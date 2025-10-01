import "reflect-metadata";
import { container } from "tsyringe";
import {
  INotificationService,
  NOTIFICATION_SERVICE_TOKEN,
} from "./interfaces/INotificationService";
import { EmailService } from "./services/EmailService";
import { NotificationService } from "./services/NotificationService";

container.register<INotificationService>(NOTIFICATION_SERVICE_TOKEN, {
  useClass: EmailService,
});

async function main() {
  const notificationService = container.resolve(NotificationService);
  notificationService.notify("Hello from TSyringe!");
}

main().catch((error) => {
  console.error("Failed to run notification pipeline", error);
});
