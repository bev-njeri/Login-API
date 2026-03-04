async function runSyncCycle(db, contract) {
    const pending = await db.collection("users")
    .find({ verified: true, syncedOnChain: false })
    .toArray();

    for(const user of pending) {
        const tx = await contract.setVerified(user.wallet, true);
        await tx.wait();

        await db.collection("users").updateOne(
            { _id: user._id},
            { $set: { syncedOnChain: true } }
        );
    }
}
module.exports = runSyncCycle;