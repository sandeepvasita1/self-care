const express = require("express");
const router = express.Router();

const {registerDoctor,verifyOTP,resendOTP} =require("../controllers/DoctorController")

router.post("/register", registerDoctor);
router.post("/verify-otp", verifyOTP);
router.post("/resend-otp", resendOTP);

module.exports = router;