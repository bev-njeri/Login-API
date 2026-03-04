export default {
    mongoUri: process.env.MONGO_URI,
    rpcUri: process.env.RPC_URL,
    oraclePrivateKey: process.env.ORACLE_PRIVATE_KEY,
    contractAddress: process.env.CONTRACT_ADDRESS,
    ownerContract: require("./login.json")
};