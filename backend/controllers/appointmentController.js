const Appointment = require("../models/Appointment");

exports.createAppointment = async (req, res, next) => {
  try {
    const { doctorType, appointmentDate, timeSlot, comments, doctorId } = req.body;
    if (!doctorType || !appointmentDate || !timeSlot) {
      return res.status(400).json({ message: "Doctor type, date, and time slot are required." });
    }

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const reportUrl = req.file ? `${baseUrl}/uploads/${req.file.filename}` : "";

    const appointment = await Appointment.create({
      patientId: req.user._id,
      doctorId: doctorId || undefined,
      doctorType,
      appointmentDate: new Date(appointmentDate),
      timeSlot,
      comments: comments || "",
      reportUrl,
      status: "Confirmed",
    });

    res.status(201).json(appointment);
  } catch (err) {
    next(err);
  }
};

exports.getMyAppointments = async (req, res, next) => {
  try {
    const { year } = req.query;
    const filter = req.user.role === "doctor" ? {} : { patientId: req.user._id };

    if (year && year !== "all") {
      const y = Number(year);
      if (!Number.isNaN(y)) {
        filter.appointmentDate = {
          $gte: new Date(`${y}-01-01T00:00:00.000Z`),
          $lte: new Date(`${y}-12-31T23:59:59.999Z`),
        };
      }
    }

    const appointments = await Appointment.find(filter)
      .populate("patientId", "name email contactNumber personalDetails")
      .populate("doctorId", "name email doctorProfile")
      .sort({ appointmentDate: -1 });

    res.json(appointments);
  } catch (err) {
    next(err);
  }
};

exports.updateAppointmentStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowed = ["Pending", "Confirmed", "Completed", "Cancelled"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status value." });
    }

    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found." });
    }

    appointment.status = status;
    await appointment.save();
    res.json(appointment);
  } catch (err) {
    next(err);
  }
};