import { Module } from '@nestjs/common';
import { AppConfigModule } from './config/config.module';
import { TelegramModule } from './telegram/telegram.module';
import { AppController } from './app.controller';

@Module({
  imports: [AppConfigModule, TelegramModule],
  controllers: [AppController],
})
export class AppModule {}
