import { Router } from "express";
import {
  addServerController,
  removeServerController,
  listServersController,
} from "../controllers/server.controller.js";

const router = Router();

router.post("/servers", addServerController);
router.delete("/servers", removeServerController);
router.get("/servers", listServersController);

export default router;