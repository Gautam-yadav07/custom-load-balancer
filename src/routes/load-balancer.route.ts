
import express from 'express';
import { proxyController } from '../controllers/proxy.controller.js';

const router = express.Router()

router.use("/", proxyController)

export default router;