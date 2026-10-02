import { CreateBookindto } from "../dto/hotel.booking.dto";
import { confirmBooking, createBooking, createIdempotencyKey, finaliseIdempotencyKey, getidempotencyKeywithlock } from "../repo/Booking";
import { BadRequestError, InternalServerError, NotFoundError } from "../utils/errors/app.error";
import { generateIdempotency } from "../utils/generateIdempotencyKey";
import {prisma} from '../lib/prisma';
import { redlock } from "../config/redis.config";
import { serverConfig } from "../config";

//booking template
export async function createBookingService(createdto:CreateBookindto) { //when im goint to create a booking then i am going to create a idempotencykey whcih will be used in all the flow

   const ttl = serverConfig.LOCK_TTL; //to losse the lock in 5 mintues
   const bookingResource = `hotel:${createdto.hotelId}-user:${createdto.userId}`; //on which we want to take a lock

    //key:hotelid-value -userid
     
    //acquire a lock in hotel id
    let lock;
    console.log(`This is lock!`);
    

    try{
     lock = await redlock.acquire([bookingResource], ttl);
     console.log(`lock is ${lock}`);
     
     const booking = await createBooking({
       userId:createdto.userId,
       hotelId:createdto.hotelId,
       totalGuestes:createdto.totalGuests,
       bookingAmount:createdto.bookingAmount
  })  

  ///afther creating booking genrate idempotency key
  const idempotencyKey  = generateIdempotency(); 

  //after generating idempotencykey create idempotencykey
  await createIdempotencyKey(idempotencyKey, booking.id);

  return {
    bookingId : booking.id,
    idempotencyKey: idempotencyKey
  };

    }catch(error){
      throw new InternalServerError(`Failed to aquire a lock!!`)
    }
}

///function to finalise booking
export async function confirmBookingookingService(idempotencyKey: string) {
   console.log("entering");
   
     ///wrap all the transaction in one transaction
     return await prisma.$transaction(async (tx)=>{
          //get instamce of idempotencykey 
    const idempotencyKeyData = await getidempotencyKeywithlock(tx,idempotencyKey); //make the db query and fetch the idempotency data
        if(!idempotencyKeyData){
            throw new NotFoundError(`IdempotencyKey not found`)
        }
        console.log("entering 2");
        
      if(idempotencyKeyData.finalized){ ///as soon as anoher reuest we check if ket is already finalised we dont do another booking forthem
            throw new BadRequestError(`booking finalided`)
        }

        const booking =  await confirmBooking(tx,idempotencyKeyData.bookingId)
        await finaliseIdempotencyKey(tx,idempotencyKey);

        return booking;
     })   
}