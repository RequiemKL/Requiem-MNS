import { Module } from '@nestjs/common';
import { AppConfigModule } from '../config/config.module';
import { TelegramService } from './telegram.service';
import { IdempotencyService } from './idempotency.service';

@Module({
  imports: [AppConfigModule],
  providers: [TelegramService, IdempotencyService],
  exports: [TelegramService, IdempotencyService],
})
export class TelegramModule {}
