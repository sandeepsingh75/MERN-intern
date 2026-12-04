import mongoose from "mongoose";
import dotenv from 'dotenv';

export const mongoConn = () =>{
    dotenv.config();
    try{
        mongoose.connect(process.env.MONGO_URI_LOCAL);
        console.log("MongoDB connected");
    }catch(error){
        console.log("MongoDB Error:",error.message)
    }
}