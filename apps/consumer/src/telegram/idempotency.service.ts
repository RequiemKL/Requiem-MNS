import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class IdempotencyService {
  private readonly processedIds = new Set<string>();
  private readonly logger = new Logger(IdempotencyService.name);
  private readonly maxSize = 10_000;

  public isDuplicate(eventId: string): boolean {
    if (this.processedIds.has(eventId)) {
      this.logger.warn(`Дубликат события: ${eventId}`);
      return true;
    }
    this.processedIds.add(eventId);
    if (this.processedIds.size > this.maxSize) {
      const toDelete = Math.floor(this.maxSize / 2);
      let count = 0;
      for (const id of this.processedIds) {
        if (count >= toDelete) break;
        this.processedIds.delete(id);
        count++;
      }
    }
    return false;
  }
}
