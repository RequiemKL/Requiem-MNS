import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Requiem-MNS Producer API')
    .setDescription('API для отправки событий в RabbitMQ')
    .setVersion('1.0')
    .setContact('Реквием Константин Леонидович', '', '')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(3000);
  console.log('Producer запущен на http://localhost:3000');
  console.log('Swagger: http://localhost:3000/api/docs');
}
bootstrap();