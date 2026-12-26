const Doctor = require("../models/Doctor");
const transporter = require("../config/mailer");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const registerDoctor = async (req, res) => {
  try {
    const {
      name,
      dateOfBirth,
      gender,
      phone_number,
      email,
      specialization,
      qualification,
      experience,
      consultation_fee,
      location,
      about,
      offers_video,
      password,
      confirmPassword,
    } = req.body;

    // Check existing doctor
    const existingDoctor = await Doctor.findOne({
      $or: [
        { email: email.toLowerCase() },
        { phone_number: phone_number }
      ]
    });

    if (existingDoctor) {
      return res.status(409).json({
        message: "Email or phone already registered"
      });
    }

    const otp = crypto.randomInt(1000, 10000).toString();

    const hashedPassword = await bcrypt.hash(password, 10);
    const hashedOTP = await bcrypt.hash(otp, 10);

    const doctor = await Doctor.create({
      name,
      dob: dateOfBirth,
      gender,
      phone_number,
      email: email.toLowerCase(),
      specialization,
      qualification,
      experience,
      consultation_fee,
      location,
      about,
      offers_video,
      password: hashedPassword,
    //   profile_image,
    //   document,
      verification_status: "Pending",
      account_status: false,
      otp: hashedOTP,
      otpExpiresAt: new Date(Date.now() + 5 * 60 * 1000)
    });

    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: doctor.email,
        subject: "Self-Care Doctor Email Verification",
        text: `Your Self-Care Doctor verification OTP is ${otp}. It expires in 5 minutes.`
      });
    } catch (emailError) {
      await Doctor.findByIdAndDelete(doctor._id);
      throw emailError;
    }

    return res.status(201).json({
      message: "Doctor registration successful. OTP sent to your email.",
      doctorId: doctor._id
    });

  } catch (error) {
    console.log("Doctor Registration Error:", error.message);

    return res.status(500).json({
      message: "Doctor registration failed. Please try again."
    });
  }
};

const verifyOTP = async (req, res) => {
  try {
    const { doctorId, otp } = req.body;

    if (!doctorId || !otp) {
      return res.status(400).json({
        message: "Doctor ID and OTP are required"
      });
    }

    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return res.status(404).json({
        message: "doctor not found"
      });
    }

    if (doctor.account_status === true) {
      return res.status(400).json({
        message: "Account already verified"
      });
    }

    if (!doctor.otp || !doctor.otpExpiresAt) {
      return res.status(400).json({
        message: "OTP not found. Please register again."
      });
    }

    if (Date.now() > doctor.otpExpiresAt.getTime()) {
      doctor.otp = undefined;
      doctor.otpExpiresAt = undefined;
      await doctor.save();

      return res.status(400).json({
        message: "OTP expired. Please request a new OTP."
      });
    }

    const isMatch = await bcrypt.compare(
      String(otp),
      doctor.otp
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid OTP"
      });
    }

    doctor.account_status = true;

    doctor.otp = undefined;
    doctor.otpExpiresAt = undefined;

    await doctor.save();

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
    const { doctorId } = req.body;

    if (!doctorId) {
      return res.status(400).json({
        message: "doctor ID is required",
      });
    }

    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return res.status(404).json({
        message: "doctor not found",
      });
    }

    if (doctor.account_status) {
      return res.status(400).json({
        message: "Account already verified",
      });
    }

    const otp = crypto.randomInt(1000, 10000).toString();
    const hashedOTP = await bcrypt.hash(otp, 10);

    doctor.otp = hashedOTP;
    doctor.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await doctor.save();

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: doctor.email,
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
module.exports = {
  registerDoctor,
  verifyOTP,
  resendOTP
};