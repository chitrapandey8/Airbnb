import Redis from "ioredis";
import { serverConfig } from ".";

function connectToRedis(){
   try{
     
    let connection: Redis;

    const redisConfig = {
        port: serverConfig.REDIS_PORT,
        host: serverConfig.REDIS_HOST,
        maxRetriesPerRequest: null, //tells io redis to retry commands indefinity instead of failing after a defaultf nuber of reterie (20)., commaly required by libraries like bullmq,
    }

    return () => {
        if(!connection){
            connection = new Redis(redisConfig);
            return connection;
        }
        return connection;
    }

   }catch(error){
       console.log(`Error connecting to redis:`, error);
       throw error;
       
   }    
}
export const getRedisConnectionObject = connectToRedis();