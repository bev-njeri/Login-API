import mongoose from 'mongoose';

const { Schema } = mongoose;

export async function setUserOnChain({ blockchain, name, email, dateOfBirth }) {
  if (!blockchain || typeof blockchain.setUserOnChain !== 'function') {
    throw new Error('A blockchain client with setUserOnChain() is required.');
  }

  const result = await blockchain.setUserOnChain({ name, email, dateOfBirth });
  console.log(result);
  return result;
}

const usersSchema = new Schema({
  name: String,
  email: String,
  password: String,
  dateOfBirth: Date,
  verified: Boolean,
  verificationToken: String
});

const Users = mongoose.models.Users || mongoose.model('Users', usersSchema);

export default Users;
