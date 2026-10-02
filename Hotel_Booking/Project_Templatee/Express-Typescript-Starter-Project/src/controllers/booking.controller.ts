import { Request, Response } from "express";
import { confirmBookingookingService, createBookingService } from "../service/booking.service";


export const bookingController = async(req:Request, res:Response) => {
   const booking = await createBookingService(req.body); //first valudate the req.body

     res.status(201).json({
        bookingId:booking.bookingId,
        idempotencyKey:booking.idempotencyKey
     })               
} 

export const confirmBookingHandler  = async (req:Request, res: Response) => {
     const booking = await confirmBookingookingService(req.params.idempotencyKey)

     res.status(200).json({
        bookingId: booking.id,
        status:booking.status
     })
}