import { autoInjectable } from "tsyringe";
import { binding, when } from '@lynxwall/cucumber-tsflow'
import { NotificationService } from "../services/NotificationService";


@binding()
@autoInjectable()
export class NotificationSteps {
    constructor(
        private readonly notificationService?: NotificationService
    ){}

    @when('I send a notification with message {string}')
    public async sendNotification(message: string){
        this.notificationService!.notify("hello from cucumber " + message );
    }
    

}