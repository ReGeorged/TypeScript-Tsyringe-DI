import { autoInjectable, injectable } from "tsyringe";
import { INotificationService } from "../interfaces/INotificationService";

@autoInjectable()
export class EmailService implements INotificationService {
  public sendNotification(message: string): void {
    console.log(`Sending email: ${message}`);
  }
}
