const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
  email: { type: String, required: true, lowercase: true, index: true },
  otpHash: { type: String, required: true },
  expiresAt: { type: Date, default: Date.now, expires: 300 },
});

module.exports = mongoose.model("Otp", otpSchema);