import { registry } from "tsyringe";
import { EmailService } from "./services/EmailService";

@registry([
    { token: 'INotificationService', useClass: EmailService  }
])
export class Registry {}