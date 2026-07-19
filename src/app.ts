import express from 'express';
import { healthCheckService } from './services/health-check.service.js';
import loadBalancerRoute from "./routes/load-balancer.route.js"
import { loggerMiddleware } from './middleware/logger.middleware.js';
import serverRoute from "./routes/server.route.js"
import metricsRoute from "./routes/metrics.route.js"


const app = express()

app.use(express.json());
app.use(loggerMiddleware)


app.use("/health", (req, res) => {
  res.status(200).send("OK")
})

app.use(serverRoute)
app.use(metricsRoute)

app.use(loadBalancerRoute)


healthCheckService();

export default app;