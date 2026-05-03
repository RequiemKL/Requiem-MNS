import { Controller, Post, Body } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';
import type { SendEventResult } from './app.service';
import { CreateEventDto } from './dto/create-event.dto';

@ApiTags('events')
@Controller('events')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post()
  @ApiOperation({
    summary: 'Отправить событие в очередь',
  })
  @ApiResponse({
    status: 201,
    description: 'Событие успешно отправлено в RabbitMQ',
  })
  @ApiResponse({
    status: 500,
    description: 'Ошибка при отправке',
  })
  public async createEvent(
    @Body() createEventDto: CreateEventDto,
  ): Promise<SendEventResult> {
    return this.appService.sendEvent(createEventDto);
  }
}
