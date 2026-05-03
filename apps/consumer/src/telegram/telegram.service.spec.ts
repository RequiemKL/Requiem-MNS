import { Test, TestingModule } from '@nestjs/testing';
import { TelegramService } from './telegram.service';
import { AppConfigService } from '../config/config.service';

describe('TelegramService', () => {
  let service: TelegramService;

  beforeEach(async () => {
    const mockConfigService = {
      telegram: {
        botToken: 'test-token',
        chatId: '123456789',
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TelegramService,
        {
          provide: AppConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    service = module.get<TelegramService>(TelegramService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('formatNotification', () => {
    it('should format info notification with blue emoji', () => {
      const event = {
        id: 'test-id',
        timestamp: '2026-01-01T00:00:00.000Z',
        type: 'info',
        message: 'Test message',
      };

      const result = service.formatNotification(event);

      expect(result).toContain('🔵');
      expect(result).toContain('Test message');
      expect(result).toContain('test-id');
    });

    it('should format error notification with red emoji', () => {
      const event = {
        id: 'err-id',
        timestamp: '2026-01-01T00:00:00.000Z',
        type: 'error',
        message: 'Error occurred',
      };

      const result = service.formatNotification(event);

      expect(result).toContain('🔴');
      expect(result).toContain('Error occurred');
    });

    it('should use blue emoji for unknown type', () => {
      const event = {
        id: 'unknown-id',
        timestamp: '2026-01-01T00:00:00.000Z',
        type: 'unknown',
        message: 'Unknown type',
      };

      const result = service.formatNotification(event);

      expect(result).toContain('🔵');
    });
  });

  describe('sendMessage', () => {
    it('should not send if token is empty', async () => {
      const mockService = new TelegramService({
        telegram: { botToken: '', chatId: '' },
        rabbitmq: { url: '', queue: '' },
      } as AppConfigService);

      await expect(
        mockService.sendMessage('', 'test'),
      ).resolves.toBeUndefined();
    });
  });
});
