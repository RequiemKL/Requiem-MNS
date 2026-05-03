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
    it('should return success with a valid UUID eventId', () => {
      const dto = {
        message: 'Test message',
        type: 'info',
      };

      const result = service.sendEvent(dto);

      expect(result.success).toBe(true);
      expect(result.eventId).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      );
      expect(result.message).toBe('Событие отправлено в очередь');
    });

    it('should generate unique eventIds', () => {
      const dto = { message: 'Test', type: 'info' };

      const result1 = service.sendEvent(dto);
      const result2 = service.sendEvent(dto);

      expect(result1.eventId).not.toBe(result2.eventId);
    });
  });
});
