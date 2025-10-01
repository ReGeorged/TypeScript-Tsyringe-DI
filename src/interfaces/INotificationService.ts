export interface INotificationService {
  sendNotification(message: string): void;
}

export const NOTIFICATION_SERVICE_TOKEN = "INotificationService";
