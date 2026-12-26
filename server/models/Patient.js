const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  dob: { type: Date, required: true },
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  blood_group: { type: String },
  phone: { type: String, required: true, unique: true, maxlength: 10 },
  location: { type: String, maxlength: 300 },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  account_status: { type: Boolean, default: false },
  otp: { type: String},
  otpExpiresAt: {type: Date},
  },
  {
    timestamps: true
  });

module.exports = mongoose.model("Patient", patientSchema);
