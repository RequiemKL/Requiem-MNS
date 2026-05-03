import { Test, TestingModule } from '@nestjs/testing';
import { AppService } from './app.service';

describe('AppService', () => {
  let service: AppService;

  beforeEach(async () => {
    const mockClientProxy = {
      emit: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AppService,
        {
          provide: 'RABBITMQ_SERVICE',
          useValue: mockClientProxy,
        },
      ],
    }).compile();

    service = module.get<AppService>(AppService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('sendEvent', () => {
    it('should return success with eventId', () => {
      const dto = {
        message: 'Test message',
        type: 'info',
      };

      const result = service.sendEvent(dto);

      expect(result.success).toBe(true);
      expect(result.eventId).toBeDefined();
      expect(result.message).toBe('Событие отправлено в очередь');
    });

    it('should generate unique eventId for each call', () => {
      const dto = { message: 'Test', type: 'info' };

      const result1 = service.sendEvent(dto);
      const result2 = service.sendEvent(dto);

      expect(result1.eventId).not.toBe(result2.eventId);
    });
  });
});
