//  mongodb
require("dotenv").config();
const express = require("express");
const app = express();

//mongo connection
require('./config/db');

//const port = process.env.port || 3000;

const usersRouter = require('./api/users');
//accepts post requests
const bodyParser = require('express').json;
app.use(express.json());
const PORT = process.env.PORT || 3000;
console.log("MONGO_URI", process.env.MONGO_URI)
app.use("/users", usersRouter);

app.listen(PORT, () => {
    console.log('Server running on ${PORT}');
})