import dotenv from "dotenv";
dotenv.config();

import mongoose from 'mongoose';

const uri = process.env.MONGO_URI;
console.log("MONGO_URI", uri);

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error("MongoDB connection err:", err));





//require('dotenv').config();
//import { connect } from "mongoose";
//connect(process.env.MONGODB_URI)
//    .then(() => console.log("MongoDB connected"))
//    .catch(err => console.error("MongoDB connection error:", err));
    
