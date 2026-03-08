const { ethers } = require("ethers");
const ABI = require("../bridge/abi.json");

//RPC Connection
const provider = new ethers.JsonRpcProvider("https://remix.ethereum.org/#lang=en&optimize&runs=200&evmVersion&version=soljson-v0.8.31+commit.fd3a2265.js")

//wallet to sign transaction
const Wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

//contract address
require("dotenv").config();
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

//contract call
const contract = new ethers.contract(CONTRACT_ADDRESS, ABI, Wallet)

async function setUserOnChain(Wallet, name, email, dateOfBirth) {
    const tx = await contract.connect(Wallet).setUserInfo(name, email, dateOfBirth);
    await tx.wait();
    return tx.hash;

}

async function getUserOnChain(address) {
    return await contract.getUserInfo(address);
}

module.exports = {
    setUserOnChain,
    getUserOnChain
};