import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import InputField from "../forms/InputField";
import { sendOtp, verifyOtp } from "../../redux/actions/authActions";
import { isValidEmail } from "../../utils/validators";

export default function OtpForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, otpSent } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [errors, setErrors] = useState({});

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setErrors({ email: "Please enter a valid email address." });
      return;
    }
    setErrors({});
    await dispatch(sendOtp(email));
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp.trim().length !== 6) {
      setErrors({ otp: "Enter the 6-digit code sent to your email." });
      return;
    }
    setErrors({});
    const user = await dispatch(verifyOtp(email, otp.trim()));
    if (user) {
      navigate(user.role === "doctor" ? "/doctor/dashboard" : "/profile");
    }
  };

  if (!otpSent) {
    return (
      <form onSubmit={handleSendOtp} className="space-y-4">
        <InputField
          id="otp-email"
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          error={errors.email}
          required
        />
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Sending code..." : "Send 6-digit OTP"}
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleVerifyOtp} className="space-y-4">
      <p className="text-xs text-ink-muted">
        We sent a 6-digit verification code to <span className="font-medium text-ink">{email}</span>.
      </p>
      <InputField
        id="otp-code"
        label="Verification Code"
        type="text"
        inputMode="numeric"
        maxLength={6}
        value={otp}
        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
        placeholder="123456"
        error={errors.otp}
        required
      />
      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? "Verifying..." : "Verify & Log in"}
      </button>
    </form>
  );
}