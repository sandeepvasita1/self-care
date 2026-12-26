const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true},
    dob: { type: Date, required: true },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    phone_number: { type: String, required: true, unique: true},
    email: {type: String,required: true,unique: true},
    specialization: { type: String, required: true},
    qualification: { type: String, required: true},
    experience: { type: Number, required: true},
    consultation_fee: { type: Number, required: true},
    location: { type: String, maxlength: 300 },
    about: { type: String, trim: true, maxlength: 2000, default: "" },
    offers_video: { type: Boolean, default: false },
    profile_image: { type: String, default: "" },
    document: { type: String, default: "" },
    password: { type: String, required: true},
    verification_status: {type: String,enum: ["Pending", "Approved", "Rejected"],default: "Pending"},
    rejection_reason: { type: String, default: "" },
    account_status: { type: Boolean, default: false },
    otp: { type: String},
    otpExpiresAt: {type: Date},
  },
  { timestamps :true });

module.exports = mongoose.model("Doctor", doctorSchema);
