// src/services/NotificationService.ts
import { autoInjectable } from "tsyringe";
import { EmailService } from "./EmailService";

@autoInjectable()
export class NotificationService {
  constructor(private readonly notificationService?: EmailService) {}

  public notify(message: string): void {
    this.notificationService?.sendNotification(message);
  }
}
