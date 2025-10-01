import { inject, injectable } from "tsyringe";
import {
  INotificationService,
  NOTIFICATION_SERVICE_TOKEN,
} from "../interfaces/INotificationService";

@injectable()
export class NotificationService {
  constructor(
    @inject(NOTIFICATION_SERVICE_TOKEN)
    private readonly notificationService: INotificationService,
  ) {}

  public notify(message: string): void {
    this.notificationService.sendNotification(message);
  }
}
