import { getRedisConnectionObject } from "../config/redis.config";
import { NotificationDto } from "../dto/notification.dto";
import { MAILER_PAYLOAD } from "../Producers/email.producers";
import { MAILER_QUEUE } from "../queues/mailer.que";
import { Job, Worker } from "bullmq";
import { renderMailTemplate } from "../Templates/Templates.handlers";
import { sendEmail } from "../services/mailer.service";
import logger from "../config/logger.config";


///this is the co sumer side , there worker gets crested gthat will pick a job  added to thw queue, and sends the email,

export const setupMailerWorker = () => {
       
    //this fucnntion takes three things:--queue name, processor function(runs once per job pulled off the queue)
    const emailProcessor = new Worker<NotificationDto>(
    MAILER_QUEUE, //name of the queue
    async (job: Job) => {
   
        if(job.name !== MAILER_PAYLOAD){
            throw new Error("Invalid job name");
        }

       //////call the service layer     
      const payload  = job.data;
      console.log(`Processing email for: ${JSON.stringify(payload)}`);
      
      
      const emailcontent = await renderMailTemplate(payload.templateid, payload.params);
      
      await sendEmail(payload.to, payload.subject, emailcontent);
      logger.info(`Email sent to ${payload.to} with subject "${payload.subject}"`)
      

    }, 
    {
        connection: getRedisConnectionObject() // this is shared singlwton redis connection
    }
)

emailProcessor.on("failed", (job, err) => {
    console.error(`Job ${job?.id} failed:`, err);
});

emailProcessor.on("completed", ()=>{
    console.log("Email processing completed successfully");
    
})
}