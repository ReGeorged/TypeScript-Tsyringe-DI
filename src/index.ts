import "reflect-metadata";
import { container } from "tsyringe";
import { NotificationService } from "./services/NotificationService";
import "./registry";


async function main() {
  const notificationService = container.resolve(NotificationService);
  notificationService.notify("Hello from TSyringe!");
}

main().catch((error) => {
  console.error("Failed to run notification pipeline", error);
});
