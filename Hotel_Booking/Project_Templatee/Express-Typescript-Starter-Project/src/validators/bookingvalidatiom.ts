import {z} from 'zod';

export const    bookingschema =  z.object({
    userId: z.number({message:"User ID must be present"}),
    hotelId: z.number({message:"HotelId must be present"}),
    totalGuests:z.number({message:"Total guests must be present"}).min(1, {message:"Total guests must be at least 1"}),
    bookingAmount:z.number({message:"Total Amount must be present"}).min(500, {message: "Booking Amount  must  be greater than 500"})

})




