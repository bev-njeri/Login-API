//acts as the shared module btn the jwt api and the SC
import { ethers } from "ethers";
import abi from "./abi.json" assert {type: "json" };

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
export const contract = new ethers.Contract(
    process.env.CONTRACT_ADDRESS,
    abi,
    provider
);
