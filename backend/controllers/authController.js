const bcrypt = require("bcryptjs");
const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User");
const Otp = require("../models/Otp");
const Appointment = require("../models/Appointment");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");
const path = require("path");
const fs = require("fs");

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  contactNumber: user.contactNumber,
  role: user.role,
  profilePicture: user.profilePicture,
  personalDetails: user.personalDetails,
  doctorProfile: user.doctorProfile,
});

exports.register = async (req, res, next) => {
  try {
    const { name, email, contactNumber, password, otp } = req.body;
    if (!name || !email || !password || !otp) {
      return res
        .status(400)
        .json({ message: "Name, email, password, and OTP are required." });
    }

    const normalizedEmail = email.toLowerCase();

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res
        .status(409)
        .json({ message: "An account with this email already exists." });
    }

    // Verify OTP
    const record = await Otp.findOne({ email: normalizedEmail });
    if (!record) {
      return res
        .status(400)
        .json({ message: "OTP expired or not found. Please request a new one." });
    }

    const isOtpValid = await bcrypt.compare(otp.toString(), record.otpHash);
    if (!isOtpValid) {
      return res
        .status(400)
        .json({ message: "Invalid OTP. Please check and try again." });
    }

    await Otp.deleteMany({ email: normalizedEmail });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email: normalizedEmail,
      contactNumber: contactNumber || "",
      password: hashedPassword,
      role: "patient",
      authProvider: "local",
      isEmailVerified: true,
    });

    const token = generateToken(user._id, user.role);
    res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !user.password) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = generateToken(user._id, user.role);
    res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
};

exports.googleAuth = async (req, res, next) => {
  try {
    const { credential } = req.body;
    if (!credential) {
      return res.status(400).json({ message: "Google credential is required." });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const email = payload.email.toLowerCase();

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        name: payload.name || email.split("@")[0],
        email,
        role: "patient",
        authProvider: "google",
        isEmailVerified: true,
        profilePicture: payload.picture || "",
      });
    }

    const token = generateToken(user._id, user.role);
    res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    res.status(401).json({ message: "Google authentication failed." });
  }
};

exports.sendOtp = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }

    const normalizedEmail = email.toLowerCase();
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const otpHash = await bcrypt.hash(otpCode, 10);

    await Otp.deleteMany({ email: normalizedEmail });
    await Otp.create({ email: normalizedEmail, otpHash });

    const logoPath = path.join(__dirname, "../assets/logo.png");
    const hasLogo = fs.existsSync(logoPath);

    const attachments = hasLogo
      ? [
          {
            filename: "logo.png",
            path: logoPath,
            cid: "carepulse-logo",
          },
        ]
      : [];

    const html = `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>CarePulse Verification Code</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f6f7f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:36px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:480px;background-color:#ffffff;border:1px solid #e4e4e7;border-radius:14px;overflow:hidden;">
            <!-- Header -->
            <tr>
              <td style="padding:28px 32px 20px;text-align:center;border-bottom:1px solid #f4f4f5;">
                ${
                  hasLogo
                    ? `<img src="cid:carepulse-logo" alt="CarePulse" width="44" height="44" style="display:inline-block;border-radius:10px;vertical-align:middle;" />`
                    : ""
                }
                <div style="margin-top:10px;font-size:20px;font-weight:700;letter-spacing:-0.02em;color:#0f2922;">
                  CarePulse
                </div>
                <div style="margin-top:2px;font-size:12px;color:#71717a;">
                  Appointment Scheduling &amp; Patient Portal
                </div>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:30px 32px;">
                <h1 style="margin:0 0 10px;font-size:18px;font-weight:600;color:#18181b;">
                  Your verification code
                </h1>
                <p style="margin:0 0 22px;font-size:14px;line-height:1.6;color:#52525b;">
                  Use the one-time password below to sign in to your CarePulse account. This code is valid for <strong>5 minutes</strong>.
                </p>

                <div style="margin:0 0 22px;padding:18px 20px;background-color:#f0f7f4;border:1px solid #d1e7dd;border-radius:10px;text-align:center;">
                  <span style="font-size:32px;font-weight:700;letter-spacing:8px;color:#114232;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;">
                    ${otpCode}
                  </span>
                </div>

                <p style="margin:0;font-size:12px;line-height:1.6;color:#71717a;">
                  If you didn't request this code, you can safely ignore this email. Never share this code with anyone—CarePulse staff will never ask for it.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:18px 32px;background-color:#fafafa;border-top:1px solid #f4f4f5;text-align:center;">
                <p style="margin:0;font-size:11px;color:#a1a1aa;">
                  &copy; ${new Date().getFullYear()} CarePulse. All rights reserved.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

    await sendEmail({
      to: normalizedEmail,
      subject: `${otpCode} is your CarePulse verification code`,
      text: `Your CarePulse verification code is ${otpCode}. It expires in 5 minutes. If you did not request this, you can safely ignore this email.`,
      html,
      attachments,
    });

    res.json({ message: "OTP sent successfully." });
  } catch (err) {
    next(err);
  }
};

exports.verifyOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required." });
    }

    const normalizedEmail = email.toLowerCase();
    const record = await Otp.findOne({ email: normalizedEmail });
    if (!record) {
      return res.status(400).json({ message: "OTP expired or not found." });
    }

    const isMatch = await bcrypt.compare(otp.toString(), record.otpHash);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid OTP." });
    }

    await Otp.deleteMany({ email: normalizedEmail });

    let user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      user = await User.create({
        name: normalizedEmail.split("@")[0],
        email: normalizedEmail,
        role: "patient",
        authProvider: "otp",
        isEmailVerified: true,
      });
    } else if (!user.isEmailVerified) {
      user.isEmailVerified = true;
      await user.save();
    }

    const token = generateToken(user._id, user.role);
    res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found." });

    const { name, contactNumber, age, gender, bloodGroup, address, emergencyContact } = req.body;

    if (name) user.name = name;
    if (contactNumber !== undefined) user.contactNumber = contactNumber;
    user.personalDetails = {
      age: age ? Number(age) : user.personalDetails?.age,
      gender: gender ?? user.personalDetails?.gender ?? "",
      bloodGroup: bloodGroup ?? user.personalDetails?.bloodGroup ?? "",
      address: address ?? user.personalDetails?.address ?? "",
      emergencyContact: emergencyContact ?? user.personalDetails?.emergencyContact ?? "",
    };

    if (req.file) {
      const baseUrl = `${req.protocol}://${req.get("host")}`;
      user.profilePicture = `${baseUrl}/uploads/${req.file.filename}`;
    }

    await user.save();
    res.json({ user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
};

exports.deleteAccount = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Account not found." });
    }

    await Appointment.deleteMany({
      $or: [{ patientId: userId }, { doctorId: userId }],
    });
    await Otp.deleteMany({ email: user.email });
    await User.findByIdAndDelete(userId);

    res.json({ message: "Account deleted successfully." });
  } catch (err) {
    next(err);
  }
};