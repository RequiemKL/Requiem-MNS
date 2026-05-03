export class NotificationEventDto {
  id!: string;
  correlationId?: string;
  timestamp!: string;
  type!: string;
  message!: string;
}
