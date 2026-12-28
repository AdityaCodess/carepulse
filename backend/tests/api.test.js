require("dotenv").config();
const request = require("supertest");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const app = require("../app");
const User = require("../models/User");
const Otp = require("../models/Otp");
const Appointment = require("../models/Appointment");

describe("CarePulse API Integration Tests", () => {
  const testEmail = "jest.patient@carepulse.test";
  const testPassword = "Password@123";
  const testOtp = "654321";
  let patientToken = "";
  let doctorToken = "";
  let createdAppointmentId = "";

  beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI);
    await User.deleteMany({ email: { $in: [testEmail, "jest.doctor@carepulse.test"] } });
    await Otp.deleteMany({ email: testEmail });

    // Seed a temporary doctor for RBAC testing
    const hashedPassword = await bcrypt.hash(testPassword, 10);
    await User.create({
      name: "Dr. Jest Tester",
      email: "jest.doctor@carepulse.test",
      password: hashedPassword,
      role: "doctor",
      authProvider: "local",
      isEmailVerified: true,
    });
  });

  afterAll(async () => {
    await User.deleteMany({ email: { $in: [testEmail, "jest.doctor@carepulse.test"] } });
    await Otp.deleteMany({ email: testEmail });
    if (createdAppointmentId) {
      await Appointment.findByIdAndDelete(createdAppointmentId);
    }
    await mongoose.connection.close();
  });

  describe("Health & Services", () => {
    test("GET /api/health returns ok", async () => {
      const res = await request(app).get("/api/health");
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe("ok");
    });

    test("GET /api/services returns an array", async () => {
      const res = await request(app).get("/api/services");
      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe("Auth & 2-Step OTP Registration", () => {
    test("POST /api/auth/register rejects missing OTP", async () => {
      const res = await request(app).post("/api/auth/register").send({
        name: "Jest Patient",
        email: testEmail,
        password: testPassword,
      });
      expect(res.statusCode).toBe(400);
    });

    test("POST /api/auth/register rejects invalid OTP", async () => {
      const otpHash = await bcrypt.hash(testOtp, 10);
      await Otp.create({ email: testEmail, otpHash });

      const res = await request(app).post("/api/auth/register").send({
        name: "Jest Patient",
        email: testEmail,
        password: testPassword,
        otp: "000000",
      });
      expect(res.statusCode).toBe(400);
    });

    test("POST /api/auth/register succeeds with valid OTP and locks role to patient", async () => {
      const res = await request(app).post("/api/auth/register").send({
        name: "Jest Patient",
        email: testEmail,
        contactNumber: "+91 98765 00001",
        password: testPassword,
        otp: testOtp,
        role: "doctor", // Attempting privilege escalation
      });

      expect(res.statusCode).toBe(201);
      expect(res.body.token).toBeDefined();
      expect(res.body.user.role).toBe("patient"); // Must stay patient
      patientToken = res.body.token;
    });

    test("POST /api/auth/login authenticates doctor account", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "jest.doctor@carepulse.test",
        password: testPassword,
      });

      expect(res.statusCode).toBe(200);
      expect(res.body.token).toBeDefined();
      expect(res.body.user.role).toBe("doctor");
      doctorToken = res.body.token;
    });
  });

  describe("Appointments & RBAC", () => {
    test("GET /api/appointments requires JWT", async () => {
      const res = await request(app).get("/api/appointments");
      expect(res.statusCode).toBe(401);
    });

    test("POST /api/appointments lets patient book an appointment", async () => {
      const res = await request(app)
        .post("/api/appointments")
        .set("Authorization", `Bearer ${patientToken}`)
        .field("doctorType", "Cardiology")
        .field("appointmentDate", "2026-12-30")
        .field("timeSlot", "10:00 AM")
        .field("comments", "Jest automated test booking");

      expect(res.statusCode).toBe(201);
      expect(res.body._id).toBeDefined();
      createdAppointmentId = res.body._id;
    });

    test("PATCH /api/appointments/:id/status blocks patient role (403)", async () => {
      const res = await request(app)
        .patch(`/api/appointments/${createdAppointmentId}/status`)
        .set("Authorization", `Bearer ${patientToken}`)
        .send({ status: "Completed" });

      expect(res.statusCode).toBe(403);
    });

    test("PATCH /api/appointments/:id/status allows doctor role (200)", async () => {
      const res = await request(app)
        .patch(`/api/appointments/${createdAppointmentId}/status`)
        .set("Authorization", `Bearer ${doctorToken}`)
        .send({ status: "Completed" });

      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe("Completed");
    });
  });
});