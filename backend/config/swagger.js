const swaggerSpec = {
  openapi: "3.0.3",
  info: {
    title: "CarePulse API",
    version: "1.0.0",
    description:
      "REST API for CarePulse — Doctor Appointment Booking, Dual Auth (Email OTP + Google OAuth), Profile Management, and Medical Report Uploads.",
  },
  servers: [
    {
      url: "http://localhost:5000/api",
      description: "Local Development Server",
    },
    {
      url: "https://your-carepulse-api.onrender.com/api",
      description: "Production (Render)",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
  tags: [
    { name: "Health", description: "Server health check" },
    { name: "Auth", description: "Authentication, OTP, Google OAuth, Profile & Account Deletion" },
    { name: "Services", description: "Clinic departments & services" },
    { name: "Appointments", description: "Booking, listing, and doctor status updates" },
  ],
  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Health check",
        responses: {
          200: { description: "API is running" },
        },
      },
    },
    "/auth/send-otp": {
      post: {
        tags: ["Auth"],
        summary: "Send 6-digit OTP to email",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email"],
                properties: {
                  email: { type: "string", format: "email", example: "patient@example.com" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "OTP sent successfully" },
          400: { description: "Email is required" },
        },
      },
    },
    "/auth/verify-otp": {
      post: {
        tags: ["Auth"],
        summary: "Verify OTP and log in (or auto-register patient)",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "otp"],
                properties: {
                  email: { type: "string", format: "email", example: "patient@example.com" },
                  otp: { type: "string", example: "123456" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Verified and logged in (returns JWT + user)" },
          400: { description: "Invalid or expired OTP" },
        },
      },
    },
    "/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Register a new patient account (requires OTP)",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "email", "password", "otp"],
                properties: {
                  name: { type: "string", example: "Aditya Bhalla" },
                  email: { type: "string", format: "email", example: "patient@example.com" },
                  contactNumber: { type: "string", example: "9876543210" },
                  password: { type: "string", example: "Password123" },
                  otp: { type: "string", example: "123456" },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Patient created (returns JWT + user)" },
          400: { description: "Missing fields or invalid/expired OTP" },
          409: { description: "Email already exists" },
        },
      },
    },
    "/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login with email and password (patient or doctor)",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: { type: "string", format: "email", example: "patient@example.com" },
                  password: { type: "string", example: "Password123" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Login successful (returns JWT + user)" },
          401: { description: "Invalid email or password" },
        },
      },
    },
    "/auth/google": {
      post: {
        tags: ["Auth"],
        summary: "Authenticate with Google OAuth ID token",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["credential"],
                properties: {
                  credential: { type: "string", example: "eyJhbGciOiJSUzI1NiIs..." },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Google login successful (returns JWT + user)" },
          401: { description: "Google authentication failed" },
        },
      },
    },
    "/auth/profile": {
      put: {
        tags: ["Auth"],
        summary: "Update current user profile & upload avatar",
        security: [{ bearerAuth: [] }],
        requestBody: {
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                properties: {
                  name: { type: "string", example: "Aditya Bhalla" },
                  contactNumber: { type: "string", example: "9876543210" },
                  age: { type: "integer", example: 21 },
                  gender: { type: "string", example: "Male" },
                  bloodGroup: { type: "string", example: "O+" },
                  address: { type: "string", example: "Mohali, Punjab" },
                  emergencyContact: { type: "string", example: "9876500000" },
                  profilePicture: { type: "string", format: "binary" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Profile updated" },
          401: { description: "Unauthorized" },
        },
      },
    },
    "/auth/account": {
      delete: {
        tags: ["Auth"],
        summary: "Permanently delete current account (cascades appointments & OTPs)",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Account deleted successfully" },
          401: { description: "Unauthorized" },
          404: { description: "Account not found" },
        },
      },
    },
    "/services": {
      get: {
        tags: ["Services"],
        summary: "Get all available clinic services/departments",
        responses: {
          200: { description: "Array of services" },
        },
      },
    },
    "/appointments": {
      get: {
        tags: ["Appointments"],
        summary: "Get appointments (patient sees own; doctor sees assigned/all)",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Array of appointments" },
          401: { description: "Unauthorized" },
        },
      },
      post: {
        tags: ["Appointments"],
        summary: "Book a new appointment (supports optional report upload)",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["doctorType", "appointmentDate", "timeSlot"],
                properties: {
                  doctorType: { type: "string", example: "Cardiology" },
                  appointmentDate: { type: "string", format: "date", example: "2026-12-30" },
                  timeSlot: { type: "string", example: "10:30 AM" },
                  comments: { type: "string", example: "Routine checkup" },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Appointment booked" },
          401: { description: "Unauthorized" },
        },
      },
    },
    "/appointments/{id}/status": {
      patch: {
        tags: ["Appointments"],
        summary: "Update appointment status (Doctor role only)",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
            description: "Appointment MongoDB ObjectId",
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["status"],
                properties: {
                  status: {
                    type: "string",
                    enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
                    example: "Confirmed",
                  },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Status updated" },
          403: { description: "Forbidden (Doctor role required)" },
          404: { description: "Appointment not found" },
        },
      },
    },
  },
};

module.exports = swaggerSpec;