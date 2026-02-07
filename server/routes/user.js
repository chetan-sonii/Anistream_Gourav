/*C:\Users\Lenovo\Downloads\Anistream\server\routes\user.js*/
const express = require("express");
const User = require("../models/User");
const router = express.Router();

// Update Subscription
router.post("/subscribe", async (req, res) => {
    const { userId } = req.body;
    try {
        const user = await User.findByIdAndUpdate(userId, { subscribed: "yes" }, { new: true });
        res.status(200).json({ success: true, user });
    } catch (error) {
        res.status(500).json({ error: "Update failed" });
    }
});

module.exports = router;