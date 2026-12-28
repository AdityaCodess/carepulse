# CarePulse : https://carepulseinn.netlify.app/

CarePulse is a full-stack MERN healthcare appointment scheduling and patient portal. Patients can register with two-step email OTP verification or Google OAuth, manage their medical profiles, upload lab reports, and book appointments with specialists. Doctors get a dedicated dashboard to manage their consultation queue and update appointment statuses.

## Features

### Authentication & Security

- **Two-Step Email OTP Registration:** Verifies email ownership with a time-limited, bcrypt-hashed 6-digit OTP sent via Nodemailer before creating an account.
- **Flexible Login:** Supports email/password login, passwordless email OTP login, and Google OAuth through `@react-oauth/google`.
- **Role-Based Access Control:** Provides separate protected routes and dashboards for patients and doctors.
- **Account Safety:** Uses strong password validation, confirmation matching, inline field-level error feedback, and a two-step account deletion flow with cascade cleanup of appointments and OTP records.

### Patient Experience

- **My Profile:** Update personal details such as age, gender, blood group, emergency contact, and address, and upload a profile picture.
- **Appointment Booking:** Schedule consultations by department, date, and time slot, with optional report or scan attachments.
- **Dashboard & History:** Track upcoming and past appointments and view status updates.

### Doctor Experience

- **Doctor Dashboard:** View appointment statistics (total, confirmed, completed, and unique patients), filter by status, inspect uploaded patient reports, and update visit statuses.
- **Visit Statuses:** Pending, confirmed, completed, and cancelled.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, Redux, Tailwind CSS, React Router, Axios, React Icons |
| Backend | Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, Nodemailer, Multer, Google Auth Library |
| Testing | Vitest, React Testing Library, Jest, Supertest |
| Deployment | Netlify, Render, MongoDB Atlas |

## Project Structure

```text
carepulse/
├── backend/
│   ├── assets/             # Brand assets, including the email logo
│   ├── controllers/        # Authentication, appointment, and service controllers
│   ├── middleware/         # JWT auth, RBAC, and Multer upload middleware
│   ├── models/             # Mongoose schemas
│   ├── routes/             # Express route definitions
│   ├── seeds/              # Database seed scripts
│   ├── tests/              # Jest and Supertest API tests
│   ├── uploads/            # Uploaded appointment and profile files
│   ├── utils/              # Token and email helpers
│   ├── app.js              # Express application setup
│   └── index.js            # Server entry point
└── frontend/
    └── src/
        ├── components/     # Shared and role-specific UI components
        ├── pages/          # Application pages
        ├── redux/          # Actions and reducers
        ├── services/       # Axios API client
        └── tests/          # Vitest and React Testing Library tests
```

## Getting Started Locally

### Prerequisites

- Node.js 18 or newer
- MongoDB Atlas or a local MongoDB instance
- A Gmail account with 2-step verification enabled and a 16-character app password
- A Google Cloud OAuth 2.0 client ID

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd carepulse
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_16_char_app_password
```

> Remove spaces from the Google app password before assigning it to `EMAIL_PASS`, and restart the server after changing `.env`.

Start the backend:

```bash
npm run dev
```

### 3. Set Up the Frontend

```bash
cd ../frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

Start the frontend:

```bash
npm run dev
```

## API Overview

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Health check |
| `GET` | `/api/services` | Public | List available medical services |
| `POST` | `/api/auth/send-otp` | Public | Send a 6-digit OTP to an email |
| `POST` | `/api/auth/register` | Public | Register a new patient with OTP |
| `POST` | `/api/auth/login` | Public | Log in with email and password |
| `POST` | `/api/auth/verify-otp` | Public | Log in or verify through email OTP |
| `POST` | `/api/auth/google` | Public | Authenticate through Google OAuth |
| `PUT` | `/api/auth/profile` | Protected | Update profile details and avatar |
| `DELETE` | `/api/auth/account` | Protected | Delete account and related data |
| `GET` | `/api/appointments` | Protected | Get appointments for the logged-in user |
| `POST` | `/api/appointments` | Patient | Book a new appointment |
| `PATCH` | `/api/appointments/:id/status` | Doctor | Update appointment status |

## Running Tests

### Backend

```bash
cd backend
npm test
```

### Frontend

```bash
cd frontend
npm test
```

## Deployment

### Backend on Render

- Set the root directory to `backend`.
- Configure the variables from `backend/.env` in the Render dashboard.
- Use `node index.js` as the start command.

### Frontend on Netlify

- Set the base directory to `frontend`.
- Use `npm run build` as the build command.
- Publish the `dist` directory.
- Configure `VITE_API_URL` with the deployed Render backend URL.
- Configure `VITE_GOOGLE_CLIENT_ID` with the Google OAuth client ID.

## License

This project is open source and available under the MIT License.
