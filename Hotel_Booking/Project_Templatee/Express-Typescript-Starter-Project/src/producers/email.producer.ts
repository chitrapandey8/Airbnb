//we just need queue and put add on it

import { NotificationDto } from "../dto/notification.dto";
import { mailerQueue } from "../queues/email.queue";


//classifing the payload
export const MAILER_PAYLOAD = "payload:mail";

export const addEmailToQueue =   async (payload: NotificationDto) => {
 await mailerQueue.add(MAILER_PAYLOAD, payload); //
 console.log(`Email added to queue: ${JSON.stringify(payload)}`);
 
} 
