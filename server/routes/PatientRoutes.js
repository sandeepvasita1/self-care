const express = require("express");
const router = express.Router();

const {
  registerPatient,
  verifyOTP,
  resendOTP,
} = require("../controllers/PatientController");

router.post("/register", registerPatient);
router.post("/verify-otp", verifyOTP);
router.post("/resend-otp", resendOTP);

module.exports = router;