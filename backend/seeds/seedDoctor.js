require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

async function run() {
  await mongoose.connect(process.env.MONGO_URI);

  const email = "doctor@carepulse.com";
  const existing = await User.findOne({ email });
  if (existing) {
    console.log("Doctor account already exists.");
    process.exit(0);
  }

  const hashedPassword = await bcrypt.hash("Doctor@123", 10);
  await User.create({
    name: "Dr. Ananya Sharma",
    email,
    contactNumber: "+91 98765 43210",
    password: hashedPassword,
    role: "doctor",
    authProvider: "local",
    isEmailVerified: true,
    doctorProfile: {
      specialization: "Cardiologist",
      experienceYears: 12,
    },
  });

  console.log("Seeded doctor: doctor@carepulse.com / Doctor@123");
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});