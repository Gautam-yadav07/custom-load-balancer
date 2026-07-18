import type { Request, Response } from "express";
import { proxyService } from "../services/proxy.service.js";


export const proxyController = async (req: Request, res: Response) => {
    try{

        await proxyService(req,res);

    }catch(err){
        res.status(500).json({
            success:false,
            message:(err as Error).message
        });

    }

}