const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "CarePulse API",
      version: "1.0.0",
      description:
        "REST API documentation for CarePulse — hospital appointment scheduling with role-based access control (Patient & Doctor), Local/Google/Email OTP auth, and Multer file uploads.",
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local Development Server",
      },
      {
        url: process.env.RENDER_EXTERNAL_URL || "https://your-carepulse-api.onrender.com",
        description: "Production Server (Render)",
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
      schemas: {
        User: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            email: { type: "string" },
            contactNumber: { type: "string" },
            role: { type: "string", enum: ["patient", "doctor"] },
            profilePicture: { type: "string" },
            personalDetails: {
              type: "object",
              properties: {
                age: { type: "number" },
                gender: { type: "string" },
                bloodGroup: { type: "string" },
                address: { type: "string" },
                emergencyContact: { type: "string" },
              },
            },
          },
        },
        Appointment: {
          type: "object",
          properties: {
            _id: { type: "string" },
            patientId: { type: "string" },
            doctorId: { type: "string" },
            doctorType: { type: "string" },
            appointmentDate: { type: "string", format: "date-time" },
            timeSlot: { type: "string" },
            comments: { type: "string" },
            reportUrl: { type: "string" },
            status: {
              type: "string",
              enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
            },
          },
        },
        Service: {
          type: "object",
          properties: {
            _id: { type: "string" },
            title: { type: "string" },
            description: { type: "string" },
            icon: { type: "string" },
            department: { type: "string" },
          },
        },
      },
    },
    tags: [
      { name: "Health", description: "Server health check" },
      { name: "Auth", description: "Authentication & profile management" },
      { name: "Services", description: "Hospital departments & services" },
      { name: "Appointments", description: "Booking, listing, and status management" },
    ],
    paths: {
      "/api/health": {
        get: {
          tags: ["Health"],
          summary: "Check API health",
          responses: {
            200: { description: "API is running" },
          },
        },
      },
      "/api/auth/register": {
        post: {
          tags: ["Auth"],
          summary: "Register a new user (patient or doctor)",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["name", "email", "password"],
                  properties: {
                    name: { type: "string", example: "Riya Sharma" },
                    email: { type: "string", example: "riya@example.com" },
                    contactNumber: { type: "string", example: "+91 98765 43210" },
                    password: { type: "string", example: "Secret@123" },
                    role: { type: "string", enum: ["patient", "doctor"], example: "patient" },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "User registered, returns JWT token and user" },
            409: { description: "Account already exists" },
          },
        },
      },
      "/api/auth/login": {
        post: {
          tags: ["Auth"],
          summary: "Login with email and password",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "password"],
                  properties: {
                    email: { type: "string", example: "doctor@carepulse.com" },
                    password: { type: "string", example: "Doctor@123" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Login successful, returns JWT token and user" },
            401: { description: "Invalid credentials" },
          },
        },
      },
      "/api/auth/google": {
        post: {
          tags: ["Auth"],
          summary: "Sign in / sign up with Google ID token",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["credential"],
                  properties: {
                    credential: { type: "string", description: "Google OAuth ID token" },
                    role: { type: "string", enum: ["patient", "doctor"] },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Authenticated with Google" },
            401: { description: "Google authentication failed" },
          },
        },
      },
      "/api/auth/send-otp": {
        post: {
          tags: ["Auth"],
          summary: "Send a 6-digit OTP to email via Nodemailer",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email"],
                  properties: {
                    email: { type: "string", example: "riya@example.com" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "OTP sent successfully" },
          },
        },
      },
      "/api/auth/verify-otp": {
        post: {
          tags: ["Auth"],
          summary: "Verify 6-digit Email OTP and issue JWT",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "otp"],
                  properties: {
                    email: { type: "string", example: "riya@example.com" },
                    otp: { type: "string", example: "482910" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "OTP verified, returns JWT token and user" },
            400: { description: "Invalid or expired OTP" },
          },
        },
      },
      "/api/auth/profile": {
        put: {
          tags: ["Auth"],
          summary: "Update logged-in user profile (supports avatar upload)",
          security: [{ bearerAuth: [] }],
          requestBody: {
            content: {
              "multipart/form-data": {
                schema: {
                  type: "object",
                  properties: {
                    name: { type: "string" },
                    contactNumber: { type: "string" },
                    age: { type: "number" },
                    gender: { type: "string" },
                    bloodGroup: { type: "string" },
                    address: { type: "string" },
                    emergencyContact: { type: "string" },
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
      "/api/services": {
        get: {
          tags: ["Services"],
          summary: "Get all hospital services/departments",
          responses: {
            200: {
              description: "List of services",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Service" },
                  },
                },
              },
            },
          },
        },
      },
      "/api/appointments": {
        get: {
          tags: ["Appointments"],
          summary: "Get appointments (patients see their own; doctors see all)",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: "year",
              in: "query",
              required: false,
              schema: { type: "string", example: "2026" },
              description: "Filter appointments by year or pass 'all'",
            },
          ],
          responses: {
            200: { description: "List of appointments" },
            401: { description: "Unauthorized" },
          },
        },
        post: {
          tags: ["Appointments"],
          summary: "Book a new appointment (optional report upload)",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "multipart/form-data": {
                schema: {
                  type: "object",
                  required: ["doctorType", "appointmentDate", "timeSlot"],
                  properties: {
                    doctorType: { type: "string", example: "Cardiology" },
                    appointmentDate: { type: "string", example: "2026-12-30" },
                    timeSlot: { type: "string", example: "10:00 AM" },
                    comments: { type: "string", example: "Routine checkup" },
                    report: { type: "string", format: "binary" },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "Appointment booked" },
            400: { description: "Missing required fields" },
          },
        },
      },
      "/api/appointments/{id}/status": {
        patch: {
          tags: ["Appointments"],
          summary: "Update appointment status (Doctor only)",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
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
                      example: "Completed",
                    },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Status updated" },
            403: { description: "Forbidden: Doctor role required" },
            404: { description: "Appointment not found" },
          },
        },
      },
    },
  },
  apis: [], // Spec is defined cleanly above
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;