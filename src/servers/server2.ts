import express, { type Request, type Response } from 'express';
import dotenv from 'dotenv'

dotenv.config();

const app = express();
const PORT = process.env.SERVER2_PORT

app.use("/health", (req:Request, res:Response)=>{
  res.status(200).send("Server is healthy")
})


app.use((req:Request, res:Response) => {
  res.status(200).json({
    server:"Server 2",
    port : PORT,
    path : req.originalUrl
  });
})


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})