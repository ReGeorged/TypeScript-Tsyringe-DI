import { injectable } from "tsyringe";
import { INotificationService } from "../interfaces/INotificationService";

@injectable()
export class EmailService implements INotificationService {
  public sendNotification(message: string): void {
    console.log(`Sending email: ${message}`);
  }
}
