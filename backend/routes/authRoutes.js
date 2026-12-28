const express = require("express");
const router = express.Router();
const {
  register,
  login,
  googleAuth,
  sendOtp,
  verifyOtp,
  updateProfile,
  deleteAccount,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");


router.post("/register", register);
router.post("/login", login);
router.post("/google", googleAuth);
router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);
router.put("/profile", protect, upload.single("profilePicture"), updateProfile);
router.delete("/account", protect, deleteAccount);

module.exports = router;