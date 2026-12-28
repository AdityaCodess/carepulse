const express = require("express");
const router = express.Router();
const appointmentController = require("../controllers/appointmentController");
const { protect, requireRole } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware.js");

router.get("/", protect, appointmentController.getMyAppointments);
router.post("/", protect, upload.single("report"), appointmentController.createAppointment);
router.patch("/:id/status", protect, requireRole("doctor"), appointmentController.updateAppointmentStatus);

module.exports = router;