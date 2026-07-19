import express from 'express';
import { healthCheckService } from './services/health-check.service.js';
import loadBalancerRoute from "./routes/load-balancer.route.js"
import { loggerMiddleware } from './middleware/logger.middleware.js';


const app = express()

app.use(express.json());
app.use(loggerMiddleware)


app.use("/health", (req, res) => {
  res.status(200).send("OK")
})

app.use(loadBalancerRoute)

healthCheckService();

export default app;