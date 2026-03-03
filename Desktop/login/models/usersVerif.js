const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const usersVerifSchema = new Schema({
    userID: String,
    uniqString: String,
    createdOn: Date,
    expiresOn: Date
});



const usersVerif = mongoose.model('usersVerif', usersVerifSchema);
module.exports = usersVerif;