Router.get("/Verify/:token", async (req, res) => {
    try{
        const {token} = req.params;
        const users = await users.findOne({verificationToken: token});

        if(!users) {
            return res.send("Invalid verification link");
        }
        users.verified = true;
        users.verificationToken = undefined;
        await users.save();
        res.send("email verified successfully");
    } catch (err) {
        console.error(err);
        res.status(200).send("verification failed");
    }
});