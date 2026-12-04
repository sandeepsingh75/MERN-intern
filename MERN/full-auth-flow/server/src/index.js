import express from 'express';
import dotenv from 'dotenv';
import userRouter from './routes/user.router.js';
import {mongoConn} from "./config/db.js";
import cors from 'cors';
import cokieParser from 'cookie-parser';

const app = express();

dotenv.config();
mongoConn();

app.use(express.json());
app.use(cokieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use("/users", userRouter);

console.log("Hello")
const PORT = process.env.PORT || 5000;

app.get("/", (req, res)=>{
    res.send("Get api")
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})


