import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsIn,
  MaxLength,
} from 'class-validator';

export class CreateEventDto {
  @ApiProperty({
    description: 'Текст уведомления для отправки в Telegram',
    example: 'Привет, мир! Это тестовое уведомление.',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(4000)
  message!: string;

  @ApiProperty({
    description: 'Тип события (info, warning, error)',
    example: 'info',
    required: false,
  })
  @IsOptional()
  @IsIn(['info', 'warning', 'error'])
  type?: string;
}
