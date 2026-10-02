import { NextFunction, Request, Response } from "express";
import logger from "../config/logger.config";

console.log("hello.ljk1");


export const pingHandler = async (req: Request, res: Response, next: NextFunction) => {
    console.log("hello2");
    
    logger.info("Ping request received");
    res.status(200).json({ message: "Pong!" });
}

// 1. have some unique id generator

// 2. put the id in the current request 