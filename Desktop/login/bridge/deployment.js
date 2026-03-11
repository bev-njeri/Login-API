import dotenv from "dotenv";

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import { ethers } from "ethers";
//import abi from "./abi.json" assert { type: "json" };
//import bytecode from "./bytecode.json" assert { type: "json" };
dotenv.config({ path: "../.env"});

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545/");

const privateKey = process.env.PRIVATE_KEY;
console.log("PRIVATE_KEY from env:", JSON.stringify(process.env.PRIVATE_KEY));
const wallet = new ethers.Wallet(privateKey, provider);

//console.log("bytecode length:", bytecode.length);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//loading the ABI
const abi = JSON.parse(fs.readFileSync(path.join(__dirname, "abi.json"), "utf8"));

console.log("ABI loaded:", Array.isArray(abi));
const bytecode = JSON.parse(fs.readFileSync(path.join(__dirname, "bytecode.json"), "utf8"));
console.log("bytecode loaded:", typeof bytecode);
console.log("Bytecode length:", bytecode.length);
const factory = new ethers.ContractFactory(abi, bytecode, wallet);


//Deploying the contract
const ownerService = wallet.address; //connecting to the constructor in the smart contract


const contract = await factory.deploy(ownerService);
await contract.waitForDeployment();
console.log("Contract deployed at", contract.target);
console.log("Deploying contract");
const code = await provider.getCode(contract.target);
console.log("Contract code length", code.length);

async function test() {
  const block = await provider.getBlockNumber();
  console.log("Connected to blockchain. Block:", block);
  console.log("Service address:", wallet.address);
  console.log("print factory", factory);

}

test();