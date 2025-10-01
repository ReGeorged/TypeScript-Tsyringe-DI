import { autoInjectable, inject } from "tsyringe";
import { INotificationService } from "../interfaces/INotificationService";
// …

@autoInjectable()
export class NotificationService {
  constructor(
    @inject("INotificationService")
    private readonly notificationService?: INotificationService
  ) {}

  public notify(message: string): void {
    this.notificationService?.sendNotification(message);
  }
}
