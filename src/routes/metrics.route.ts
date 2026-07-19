import { Router } from "express";
import { getMetricsController } from "../controllers/metrics.controller.js";

const router = Router();
router.get("/metrics", getMetricsController);

export default router;