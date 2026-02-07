/*C:\Users\Lenovo\Downloads\Anistream\server\routes\auth.js*/
const express = require("express");
const User = require("../models/User");
const router = express.Router();

// Register
router.post("/register", async (req, res) => {
    try {
        const { fullname, email, password } = req.body;
        if (!fullname || !email || !password) return res.status(401).json({ message: "All fields required" });

        const user = await User.findOne({ email });
        if (user) return res.status(401).json({ message: "User already exists" });

        const newUser = await User.create({ fullname, email, password });
        return res.status(201).json({ message: "Account created successfully", success: true });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
});

// Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || user.password !== password) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        
        // Return user data (excluding password ideally, but kept simple here)
        return res.status(200).json({ 
            message: `Welcome back ${user.fullname}`, 
            user: user,
            success: true 
        });
    } catch (error) {
        console.log(error);
    }
});
module.exports = router;