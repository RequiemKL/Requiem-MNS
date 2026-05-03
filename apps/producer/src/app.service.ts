import { Injectable, Inject, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';
import { CreateEventDto } from './dto/create-event.dto';

interface NotificationEvent {
  id: string;
  correlationId: string;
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

  public async sendEvent(
    createEventDto: CreateEventDto,
  ): Promise<SendEventResult> {
    const event: NotificationEvent = {
      id: uuidv4(),
      correlationId: uuidv4(),
      timestamp: new Date().toISOString(),
      type: createEventDto.type ?? 'info',
      message: createEventDto.message,
    };

    this.logger.log(`Отправка события в RabbitMQ: ${JSON.stringify(event)}`);

    try {
      await lastValueFrom(this.client.emit('notifications', event));
      this.logger.log(`Событие ${event.id} отправлено и подтверждено`);
      return {
        success: true,
        eventId: event.id,
        message: 'Событие отправлено в очередь',
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Неизвестная ошибка';
      this.logger.error(`Ошибка отправки события ${event.id}: ${errorMessage}`);
      throw error;
    }
  }
}
