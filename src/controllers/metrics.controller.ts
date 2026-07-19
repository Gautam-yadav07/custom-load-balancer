import type { Request, Response } from "express";
import { getMetricsService } from "../services/metrics.service.js";

export const getMetricsController = (req: Request, res: Response) => {
  try {
    const metrics = getMetricsService();

    res.status(200).json({ 
        success: true, 
        data: metrics 
    });
    
  } catch (error) {
    return res.status(500).json({
        success:false,
        message: (error as Error).message
    })
  }
};