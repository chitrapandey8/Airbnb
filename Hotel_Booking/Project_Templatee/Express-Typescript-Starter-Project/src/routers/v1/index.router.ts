import express from 'express';
import pingRouter from './ping.router';
import bookingRouter from './hotel.booking';

const v1Router = express.Router();



v1Router.use('/ping',  pingRouter);
v1Router.use('/book', bookingRouter);

export default v1Router;