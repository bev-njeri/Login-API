import dotenv from "dotenv";

import { ethers } from "ethers";
import abi from "./abi.json" assert { type: "json" };
import bytecode from "./bytecode.json" assert { type: "json" };
dotenv.config({ path: "../.env"});
console.log("bytecode loaded:", typeof bytecode);

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545/");

const privateKey = process.env.PRIVATE_KEY;
console.log("PRIVATE_KEY from env:", JSON.stringify(process.env.PRIVATE_KEY));
const wallet = new ethers.Wallet(privateKey, provider);
const factory = new ethers.ContractFactory(abi, bytecode, wallet);
console.log("bytecode length:", bytecode.length);
async function test() {
  const block = await provider.getBlockNumber();
  console.log("Connected to blockchain. Block:", block);
  console.log("Service address:", wallet.address);
  console.log("print factory", factory);

}

test();