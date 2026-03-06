const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const blockchain = require("../bridge/bchainService");
await blockchain.setUserOnChain(this.name, email, dateOfBirth);

const usersSchema = new Schema({
    name: String,
    email: String,
    password: String,
    dateOfBirth: Date,
    verified: Boolean,
    
});
verifToken: String

const users = mongoose.model('users', usersSchema);
module.exports = users;