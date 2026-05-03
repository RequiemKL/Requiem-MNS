import { Controller, Logger } from '@nestjs/common';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';
import { TelegramService } from './telegram/telegram.service';
import type { NotificationEventDto } from './dto/notification-event.dto';

interface RabbitMQChannel {
  ack(message: Record<string, unknown>): void;
  nack(
    message: Record<string, unknown>,
    requeue: boolean,
    allUpTo: boolean,
  ): void;
}

@Controller()
export class AppController {
  private readonly logger = new Logger(AppController.name);

  constructor(private readonly telegramService: TelegramService) {}

  @EventPattern('notification')
  public async handleNotification(
    @Payload() event: NotificationEventDto,
    @Ctx() context: RmqContext,
  ): Promise<void> {
    const channel: RabbitMQChannel = context.getChannelRef() as RabbitMQChannel;
    const originalMessage: Record<string, unknown> =
      context.getMessage() as Record<string, unknown>;

    this.logger.log(`Получено событие: ${event.id}`);

    try {
      const notificationText: string =
        this.telegramService.formatNotification(event);
      await this.telegramService.sendMessage('', notificationText);

      channel.ack(originalMessage);
      this.logger.log(`Событие ${event.id} обработано успешно`);
    } catch (error) {
      const errorMessage: string =
        error instanceof Error ? error.message : 'Неизвестная ошибка';
      this.logger.error(
        `Ошибка обработки события ${event.id}: ${errorMessage}`,
      );

      channel.nack(originalMessage, false, false);
    }
  }
}
