import config from "./configoracle.js";
import { runSyncCycle } from "./bridge.js";
import { MongoDB } from "mongodb";
//import { ethers } from "ethers";

async function startOracle() {
    const mongo = await MongoDB.connect(process.env.MONGO_URI);
    const db = mongo.db("usersdb");

    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
    const wallet = new ethers.Wallet(process.env.ORACLE_PRIVATE_KEY, provider);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, wallet);

    setInterval(() => runSyncCycle(db, contract), $PORT);
    
}
startOracle();