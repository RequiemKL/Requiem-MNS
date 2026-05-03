import { Injectable, Logger } from '@nestjs/common';
import { AppConfigService } from '../config/config.service';
import type { NotificationEventDto } from '../dto/notification-event.dto';

export interface ITelegramService {
  sendMessage(chatId: string, text: string): Promise<void>;
}

@Injectable()
export class TelegramService implements ITelegramService {
  private readonly logger = new Logger(TelegramService.name);
  private readonly botToken: string;
  private readonly defaultChatId: string;

  private readonly apiMirrors: string[] = [
    'https://api.telegram.org',
    'https://api.telegram.dev',
    'https://api.telegram.me',
    'https://tapi.bot',
  ];

  constructor(private configService: AppConfigService) {
    this.botToken = this.configService.telegram.botToken;
    this.defaultChatId = this.configService.telegram.chatId;

    if (!this.botToken) {
      this.logger.warn('TELEGRAM_BOT_TOKEN не установлен');
    }
  }

  public async sendMessage(chatId: string, text: string): Promise<void> {
    if (!this.botToken) {
      throw new Error('TELEGRAM_BOT_TOKEN не установлен');
    }

    const targetChatId: string = chatId || this.defaultChatId;
    if (!targetChatId) {
      throw new Error('Не указан chatId и TELEGRAM_CHAT_ID не настроен');
    }

    const encodedToken: string = encodeURIComponent(this.botToken);

    for (let i = 0; i < this.apiMirrors.length; i++) {
      const baseUrl: string = this.apiMirrors[i];
      const url: string = `${baseUrl}/bot${encodedToken}/sendMessage`;

      try {
        this.logger.log(
          `Попытка ${i + 1}/${this.apiMirrors.length}: ${baseUrl}`,
        );

        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: targetChatId,
            text: text,
            parse_mode: 'HTML',
          }),
          signal: AbortSignal.timeout(5000),
        });

        if (!response.ok) {
          const errorData = (await response.json()) as {
            description?: string;
          };
          throw new Error(
            `Telegram API: ${errorData.description ?? response.statusText}`,
          );
        }

        this.logger.log(`✅ Сообщение отправлено через ${baseUrl}`);
        return;
      } catch (error) {
        const msg: string = error instanceof Error ? error.message : 'Ошибка';
        this.logger.warn(`❌ ${baseUrl}: ${msg}`);
      }
    }

    throw new Error('Все API-зеркала недоступны');
  }

  public formatNotification(event: NotificationEventDto): string {
    const emoji: string = { error: '🔴', warning: '🟡' }[event.type] ?? '🔵';

    return [
      `${emoji} <b>Новое уведомление</b>`,
      '',
      `<b>Тип:</b> ${event.type}`,
      `<b>Сообщение:</b> ${event.message}`,
      '',
      `<i>ID: ${event.id}</i>`,
      `<i>Время: ${new Date(event.timestamp).toLocaleString('ru-RU')}</i>`,
    ].join('\n');
  }
}
