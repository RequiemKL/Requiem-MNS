import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { TelegramService } from './telegram/telegram.service';
import type { RmqContext } from '@nestjs/microservices';

describe('AppController', () => {
  let controller: AppController;
  let telegramService: TelegramService;

  beforeEach(async () => {
    const mockTelegramService = {
      formatNotification: jest.fn().mockReturnValue('Formatted notification'),
      sendMessage: jest.fn().mockResolvedValue(undefined),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: TelegramService,
          useValue: mockTelegramService,
        },
      ],
    }).compile();

    controller = module.get<AppController>(AppController);
    telegramService = module.get<TelegramService>(TelegramService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('handleNotification', () => {
    it('should ack message on success', async () => {
      const mockChannel = {
        ack: jest.fn(),
        nack: jest.fn(),
      };

      const mockMessage = { content: 'test' };
      const mockContext = {
        getChannelRef: () => mockChannel,
        getMessage: () => mockMessage,
      } as unknown as RmqContext;

      const event = {
        id: 'test-id',
        timestamp: '2026-01-01T00:00:00.000Z',
        type: 'info',
        message: 'Test',
      };

      await controller.handleNotification(event, mockContext);

      expect(mockChannel.ack).toHaveBeenCalledWith(mockMessage);
      expect(mockChannel.nack).not.toHaveBeenCalled();
    });

    it('should nack message on error', async () => {
      const mockChannel = {
        ack: jest.fn(),
        nack: jest.fn(),
      };

      const mockMessage = { content: 'test' };
      const mockContext = {
        getChannelRef: () => mockChannel,
        getMessage: () => mockMessage,
      } as unknown as RmqContext;

      const event = {
        id: 'test-id',
        timestamp: '2026-01-01T00:00:00.000Z',
        type: 'info',
        message: 'Test',
      };

      jest
        .spyOn(telegramService, 'sendMessage')
        .mockRejectedValue(new Error('Network error'));

      await controller.handleNotification(event, mockContext);

      expect(mockChannel.nack).toHaveBeenCalledWith(mockMessage, false, false);
      expect(mockChannel.ack).not.toHaveBeenCalled();
    });
  });
});
