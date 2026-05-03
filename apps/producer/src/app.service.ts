import { Injectable, Inject, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { v4 as uuidv4 } from 'uuid';
import { CreateEventDto } from './dto/create-event.dto';

interface NotificationEvent {
  id: string;
  timestamp: string;
  type: string;
  message: string;
}

export interface SendEventResult {
  success: boolean;
  eventId: string;
  message: string;
}

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  constructor(
    @Inject('RABBITMQ_SERVICE')
    private readonly client: ClientProxy,
  ) {}

  public sendEvent(createEventDto: CreateEventDto): SendEventResult {
    const event: NotificationEvent = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      type: createEventDto.type ?? 'info',
      message: createEventDto.message,
    };

    this.logger.log(`Отправка события в RabbitMQ: ${JSON.stringify(event)}`);

    this.client.emit('notification', event);

    this.logger.log(`Событие ${event.id} отправлено`);

    return {
      success: true,
      eventId: event.id,
      message: 'Событие отправлено в очередь',
    };
  }
}
