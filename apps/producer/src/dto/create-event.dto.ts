import { ApiProperty } from '@nestjs/swagger';

export class CreateEventDto {
  @ApiProperty({
    description: 'Текст уведомления для отправки в Telegram',
    example: 'Привет, мир! Это тестовое уведомление.',
  })
  message: string;

  @ApiProperty({
    description: 'Тип события (info, warning, error)',
    example: 'info',
    required: false,
  })
  type?: string;
}