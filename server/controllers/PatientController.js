
const Patient = require("../models/Patient");
const transporter = require("../config/mailer");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const registerPatient = async (req, res) => {
  try {
    const {
      name,
      dateOfBirth,
      gender,
      bloodGroup,
      phone,
      address,
      email,
      password,
      confirmPassword
    } = req.body;

    const existingPatient = await Patient.findOne({
      $or: [
        { email: email.toLowerCase() },
        { phone: phone }
      ]
    });

    if (existingPatient) {
      return res.status(409).json({
        message: "Email or phone already registered"
      });
    }

    
    const otp = crypto.randomInt(1000, 10000).toString();

    
    const hashedPassword = await bcrypt.hash(password, 10);
    const hashedOTP = await bcrypt.hash(otp, 10);

    
    const patient = await Patient.create({
      name,
      dob: dateOfBirth,
      gender,
      blood_group: bloodGroup,
      phone,
      location: address,
      email: email.toLowerCase(),
      password: hashedPassword,
      account_status: false,
      otp: hashedOTP,
      otpExpiresAt: new Date(Date.now() + 5 * 60 * 1000)
    });

    try {
      
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: patient.email,
        subject: "Self-Care Email Verification",
        text: `Your Self-Care verification OTP is ${otp}. It expires in 5 minutes.`
      });
    } catch (emailError) {
      await Patient.findByIdAndDelete(patient._id);
      throw emailError;
    }

    return res.status(201).json({
      message: "Registration successful. OTP sent to your email.",
      patientId: patient._id
    });

  } catch (error) {
    console.log("Registration Error:", error.message);

    return res.status(500).json({
      message: "Registration failed. Please try again."
    });
  }
};

const verifyOTP = async (req, res) => {
  try {
    const { patientId, otp } = req.body;

    if (!patientId || !otp) {
      return res.status(400).json({
        message: "Patient ID and OTP are required"
      });
    }

    const patient = await Patient.findById(patientId);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found"
      });
    }

    if (patient.account_status === true) {
      return res.status(400).json({
        message: "Account already verified"
      });
    }

    if (!patient.otp || !patient.otpExpiresAt) {
      return res.status(400).json({
        message: "OTP not found. Please register again."
      });
    }

    if (Date.now() > patient.otpExpiresAt.getTime()) {
      patient.otp = undefined;
      patient.otpExpiresAt = undefined;
      await patient.save();

      return res.status(400).json({
        message: "OTP expired. Please request a new OTP."
      });
    }

    const isMatch = await bcrypt.compare(
      String(otp),
      patient.otp
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid OTP"
      });
    }

    patient.account_status = true;

    patient.otp = undefined;
    patient.otpExpiresAt = undefined;

    await patient.save();

    return res.status(200).json({
      message: "Email verified successfully. Account activated."
    });

  } catch (error) {
    console.log("OTP Verification Error:", error.message);

    return res.status(500).json({
      message: "OTP verification failed"
    });
  }
};

const resendOTP = async (req, res) => {
  try {
    const { patientId } = req.body;

    if (!patientId) {
      return res.status(400).json({
        message: "Patient ID is required",
      });
    }

    const patient = await Patient.findById(patientId);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    if (patient.account_status) {
      return res.status(400).json({
        message: "Account already verified",
      });
    }

    const otp = crypto.randomInt(1000, 10000).toString();
    const hashedOTP = await bcrypt.hash(otp, 10);

    patient.otp = hashedOTP;
    patient.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await patient.save();

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: patient.email,
      subject: "Self-Care New Verification OTP",
      text: `Your new verification OTP is ${otp}. It expires in 5 minutes.`,
    });

    return res.status(200).json({
      message: "New OTP sent successfully",
    });
  } catch (error) {
    console.log("Resend OTP Error:", error.message);

    return res.status(500).json({
      message: "Unable to resend OTP",
    });
  }
};
module.exports = { registerPatient,verifyOTP,resendOTP };
