import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545/");

async function test() {
  const block = await provider.getBlockNumber();
  console.log("Connected to blockchain. Block:", block);
}

test();