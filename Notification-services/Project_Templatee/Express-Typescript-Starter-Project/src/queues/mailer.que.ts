//This creates a queue with a name queue-mailer , using bullmq which uses redis under the hood,
import { Queue } from "bullmq";
import { getRedisConnectionObject } from "../config/redis.config";

export  const MAILER_QUEUE = "queue-mailer"; //ginving name to queue, and exporting so that i can sue in other part of the project instead of hard coding it

export const  mailerQueue = new Queue(MAILER_QUEUE, { //creating queue instance
    connection: getRedisConnectionObject(),
})