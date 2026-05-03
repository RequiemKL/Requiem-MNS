import { Injectable } from '@nestjs/common';

interface TelegramConfig {
  botToken: string;
  chatId: string;
}

interface RabbitMQConfig {
  url: string;
  queue: string;
}

interface AppConfig {
  telegram: TelegramConfig;
  rabbitmq: RabbitMQConfig;
}

@Injectable()
export class AppConfigService {
  private readonly config: AppConfig;

  constructor() {
    this.config = {
      telegram: {
        botToken: this.getEnv('TELEGRAM_BOT_TOKEN'),
        chatId: this.getEnv('TELEGRAM_CHAT_ID'),
      },
      rabbitmq: {
        url: this.getEnv('RABBITMQ_URL', 'amqp://localhost:5672'),
        queue: this.getEnv('RABBITMQ_QUEUE', 'notifications'),
      },
    };
  }

  get telegram(): TelegramConfig {
    return this.config.telegram;
  }

  get rabbitmq(): RabbitMQConfig {
    return this.config.rabbitmq;
  }

  private getEnv(key: string, defaultValue?: string): string {
    const value: string | undefined = process.env[key];

    if (value !== undefined && value !== '') {
      return value;
    }

    if (defaultValue !== undefined) {
      return defaultValue;
    }

    return '';
  }
}
