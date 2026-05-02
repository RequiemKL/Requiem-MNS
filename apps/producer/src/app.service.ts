import { Injectable, Inject, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { v4 as uuidv4 } from 'uuid';
import { CreateEventDto } from './dto/create-event.dto';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  constructor(
    @Inject('RABBITMQ_SERVICE') private readonly client: ClientProxy,
  ) {}

  async sendEvent(createEventDto: CreateEventDto) {
    const event = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      type: createEventDto.type || 'info',
      message: createEventDto.message,
    };

    this.logger.log(`Отправка события в RabbitMQ: ${JSON.stringify(event)}`);

    try {
      await this.client.emit('notification_event', event).toPromise();
      this.logger.log(`Событие ${event.id} успешно отправлено`);
      return {
        success: true,
        eventId: event.id,
        message: 'Событие отправлено в очередь',
      };
    } catch (error) {
      this.logger.error(`Ошибка отправки события ${event.id}: ${error.message}`);
      throw error;
    }
  }
}