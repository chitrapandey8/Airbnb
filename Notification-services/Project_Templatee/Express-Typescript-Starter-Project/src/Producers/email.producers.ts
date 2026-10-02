//this is a producer function that actually pushes an email job, 
//we just need queue and put add on it

import logger from "../config/logger.config";
import { NotificationDto } from "../dto/notification.dto";
import { mailerQueue } from "../queues/mailer.que";


//classifing the payload
export const MAILER_PAYLOAD = "payload:mail"; //giving job name, every job added via addemialtoqueue gets tagged with the name, producer names the job 

export const addEmailToQueue =   async (payload: NotificationDto) => {
 await mailerQueue.add(MAILER_PAYLOAD, payload, {
    attempts: 5,
    backoff: {type: "exponential", delay: 5000}, 
    removeOnComplete: true, 
    removeOnFail: false
 }); //this is bullmq api to push new job onto queue, this payload becomes job.data in processor when worker picks up
 console.log(`Email added to queue: ${JSON.stringify(payload)}`);
 logger.info(`Email queued for ${payload.to}`);
 
} 

    