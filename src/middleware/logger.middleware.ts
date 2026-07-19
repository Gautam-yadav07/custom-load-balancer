import type{ Request, Response, NextFunction } from "express";

export const loggerMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    const start = Date.now();
   
    console.log(`${req.method} ${req.url}`)
    console.log("Started :", new Date().toLocaleString())

    res.on("finish", () => {

        const end = Date.now();
        console.log("Status :", res.statusCode);
        console.log("Response Time :", end - start, "ms")
        

    });

    next();
};