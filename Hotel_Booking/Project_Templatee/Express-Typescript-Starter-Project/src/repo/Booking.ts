import {  Prisma , IdempotencyKey} from "../generated/prisma/client";
import { prisma } from "../lib/prisma";
import { validate as isValid} from "uuid";
import { BadRequestError, NotFoundError } from "../utils/errors/app.error";

////////////////////These are just db quering happening here

export async function createBooking(bookinginput: Prisma.BookingCreateInput) {
     const booking = await prisma.booking.create({
        data:bookinginput
     })
     console.log(booking);
     return booking;     
}


export async function createIdempotencyKey(idemkey:string, bookingId:number) {
    const idempotencykey = await prisma.idempotencyKey.create({
        data:{
          idemkey,
         booking:{
            connect:{
                id : bookingId
            }
         }
        }
    })
  return idempotencykey;
    
}

///fucntion to get idempotency Key
export async function getidempotencyKeywithlock(tx:Prisma.TransactionClient ,key: string) {
    console.log("idempotency!");
    
     if(!isValid(key)){
        throw new BadRequestError(`Invalid idempotency key format!`)
     }
      
     console.log("till here ");
     
     //defiinig type as array of custom objects.
     const idempotencyKey: Array<IdempotencyKey>= await tx.$queryRaw(   ///thisis howbwe do raw query in prisma
        Prisma.raw(`SELECT * FROM IdempotencyKey WHERE idemkey = '${key}' FOR UPDATE;`)
     )
     
     console.log(`idempotency Key with lock ${idempotencyKey}` );
      
     if(!idempotencyKey || idempotencyKey.length === 0){
           throw new NotFoundError(`Idempotency key not found!`);
     }
      
     return idempotencyKey[0];
}

export async function getBookingById(bookingId: number) {
    const booking =  await prisma.booking.findUnique({
        where:{
            id:bookingId
        }
    })
  return booking;
}

export async function confirmBooking(tx:Prisma.TransactionClient,bookingId: number ) {
    const booking = await tx.booking.update({
       where:{
        id:bookingId
       },
       data:{
        status:"CONFIRMED"
       }
    })
    return booking;
}

export async function cancelBooking(bookingId:number) {
    const booking = await prisma.booking.update({
        where:{
            id:bookingId
        },
        data:{
            status:"CANCELLED"
        }
    })
    return booking;
}

export async function finaliseIdempotencyKey(tx:Prisma.TransactionClient, idemkey:string) {
    const idempotencyKey = await tx.idempotencyKey.update({
        where:{
            idemkey
        },
        data:{
            finalized:true
        }
    })
    return idempotencyKey;
}