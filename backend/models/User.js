const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    contactNumber: { type: String, default: "" },
    password: { type: String }, // Optional for Google/OTP users
    role: { type: String, enum: ["patient", "doctor"], default: "patient" },
    authProvider: { type: String, enum: ["local", "google", "otp"], default: "local" },
    isEmailVerified: { type: Boolean, default: false },
    profilePicture: { type: String, default: "" },
    personalDetails: {
      age: { type: Number },
      gender: { type: String, default: "" },
      bloodGroup: { type: String, default: "" },
      address: { type: String, default: "" },
      emergencyContact: { type: String, default: "" },
    },
    doctorProfile: {
      specialization: { type: String, default: "" },
      experienceYears: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);