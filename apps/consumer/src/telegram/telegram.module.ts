import { Module } from '@nestjs/common';
import { AppConfigModule } from '../config/config.module';
import { TelegramService } from './telegram.service';

@Module({
  imports: [AppConfigModule],
  providers: [TelegramService],
  exports: [TelegramService],
})
export class TelegramModule {}
