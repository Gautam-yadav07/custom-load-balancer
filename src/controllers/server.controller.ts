import type { Request, Response } from "express";
import {
  addServerService,
  removeServerService,
  listServersService,
} from "../services/load-balancer.service.js";

export const addServerController = (req: Request, res: Response) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ 
        success: false, 
        message: "url is required" 
    })
      
    }
    const server = addServerService(url);

    res.status(201).json({ 
        success: true, 
        message:"New server is added successfully",
        data: server 
    })

  } catch (err) {
    res.status(400).json({ 
        success: false, 
        message: (err as Error).message 
    })
  }
};

export const removeServerController = (req: Request, res: Response) => {
  try {
    const { url } = req.body;
    if (!url) {
      res.status(400).json({ 
        success: false, 
        message: "url is required" 
    })

    }

    removeServerService(url);

    res.status(200).json({ 
        success: true, 
        message: "Server removed" 
    })

  } catch (error) {
    res.status(500).json({ 
        success: false, 
        message: (error as Error).message 
    })
  }
};


export const listServersController = (req: Request, res: Response) => {
  try {
    const list = listServersService();

    res.status(200).json({ 
        success: true, 
        data: list 
    });
  } catch (error) {
    res.status(500).json({
        success:false,
        message: (error as Error).message 


    })
    
  }
};