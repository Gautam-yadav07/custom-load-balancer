import express from 'express';
import { healthCheckService } from './services/health-check.service.js';



const app = express()

app.use(express.json())


app.use("/health", (req, res) => {
  res.status(200).send("OK")
})

healthCheckService();

export default app;