const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const usersSchema = new Schema({
    name: String,
    email: String,
    password: String,
    dateOfBirth: Date,
    verified: Boolean,
    
});
verificationToken: String

const users = mongoose.model('users', usersSchema);
module.exports = users;