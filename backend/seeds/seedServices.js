require("dotenv").config();
const mongoose = require("mongoose");
const Service = require("../models/Service");

const services = [
  {
    title: "General Medicine",
    description: "Routine check-ups, fever management, preventive care, and chronic conditions.",
    icon: "default",
    department: "General",
  },
  {
    title: "Cardiology",
    description: "Heart health evaluations, ECG reviews, and blood pressure management.",
    icon: "heart",
    department: "Cardiology",
  },
  {
    title: "Dermatology",
    description: "Skin, hair, and allergy consultations with photo and report support.",
    icon: "shield",
    department: "Dermatology",
  },
  {
    title: "Pediatrics",
    description: "Child wellness visits, immunizations, and developmental guidance.",
    icon: "activity",
    department: "Pediatrics",
  },
  {
    title: "Orthopedics",
    description: "Joint pain, sports injuries, fractures, and mobility care.",
    icon: "activity",
    department: "Orthopedics",
  },
  {
    title: "Neurology",
    description: "Headaches, migraines, nerve care, and specialist diagnostics.",
    icon: "shield",
    department: "Neurology",
  },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  await Service.deleteMany({});
  await Service.insertMany(services);
  console.log("Seeded 6 hospital services.");
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});