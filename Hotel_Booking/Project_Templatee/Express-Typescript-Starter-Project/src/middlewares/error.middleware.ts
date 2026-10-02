import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/errors/app.error";

export const appErrorHandler = (err: AppError, req: Request, res: Response, next: NextFunction) => {

    console.log(err);
   
    


    const statuscode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error!'
    

    res.status(statuscode).json({
        success: false,
        message: message,
        name:err.name
    });
}

export const genericErrorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    console.log(err);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
}