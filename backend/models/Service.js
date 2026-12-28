const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    icon: { type: String, default: "default" },
    department: { type: String, default: "General" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);