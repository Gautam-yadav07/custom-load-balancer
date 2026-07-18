import type { Request, Response,NextFunction } from "express";
import { getNextServerService } from "../services/load-balancer.service.js";


export const getNextServerController = async(req:Request, res:Response, next:NextFunction)=>{
  try {
    const server = await getNextServerService()

    return res.status(200).json({
      success:true,
      data:server
    })
    
  } catch (error) {
    return res.status(500).json({
      success:false,
      message:(error as Error).message,
  
    })
  }
}