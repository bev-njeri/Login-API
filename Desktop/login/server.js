//  mongodb
import dotenv from "dotenv";
dotenv.config();

import express, { json } from "express";
const app = express();

//mongo connection
import './config/db.js';

//const port = process.env.port || 3000;

import usersRouter from './api/users.js';

//accepts post requests
//import { json as bodyParser } from 'express';
app.use(json());
const PORT = process.env.PORT || 3000;
//console.log("MONGO_URI", process.env.MONGO_URI)
app.use("/users", usersRouter);

app.listen(PORT, () => {
    console.log('Server running on ${PORT}');
});