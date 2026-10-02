import express from 'express';
import { validateRequestBody } from '../../validators';
import { bookingschema } from '../../validators/bookingvalidatiom';
import { bookingController, confirmBookingHandler } from '../../controllers/booking.controller';

const  bookingRouter = express.Router();

bookingRouter.post('/', validateRequestBody(bookingschema), bookingController);
bookingRouter.post('/confirm/:idempotencyKey', confirmBookingHandler);

export default bookingRouter;