//  mongodb
require('./config/db');

const app = require('express')();
const port = process.env.port || 3000;

const usersRouter = require('./api/users');
//accepts post requests
const bodyParser = require('express').json;
app.use(bodyParser());

app.use('/users', usersRouter)

app.listen(port, () => {
    console.log('Server running on ${PORT}');
})