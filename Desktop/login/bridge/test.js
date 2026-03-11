import dotenv from "dotenv";

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import { ethers } from "ethers";
//import abi from "./abi.json" assert { type: "json" };
//import bytecode from "./bytecode.json" assert { type: "json" };
dotenv.config({ path: "../.env"});

//BC connection
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545/");

//console.log("bytecode length:", bytecode.length);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//loading the ABI
const abi = JSON.parse(fs.readFileSync(path.join(__dirname, "abi.json"), "utf8"));

const contractAddress = process.env.CONTRACT_ADDRESS;

const contract = new ethers.Contract(contractAddress, abi, provider);
export default contract;
test();