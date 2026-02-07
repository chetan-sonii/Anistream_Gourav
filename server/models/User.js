const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    fullname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    subscribed: { type: String, default: "no" } // 'yes' or 'no'
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);