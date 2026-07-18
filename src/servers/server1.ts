import express, { type Request, type Response } from 'express';
import dotenv from 'dotenv'

const app = express();

dotenv.config();
const PORT = process.env.SERVER1_PORT


app.get("/health", (req:Request, res:Response)=>{
  res.status(200).send("Server is healthy")
})


app.use((req:Request, res:Response) => {
  res.status(200).json({
    server:"Server 1",
    port : PORT,
    path : req.originalUrl
  });
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})