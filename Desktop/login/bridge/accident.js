import { ethers } from "ethers";
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545/");
const code = await provider.getCode("0x8626f6940e2eb28930efb4cef49b2d1f2c9c1199");

if (code === "0x8626f6940e2eb28930efb4cef49b2d1f2c9c1199") {
  console.log("No contract deployed here");
} else {
  console.log("Contract exists at this address");
}