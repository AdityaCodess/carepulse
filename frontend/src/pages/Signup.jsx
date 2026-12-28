import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { GoogleLogin } from "@react-oauth/google";
import api from "../services/api";
import { registerUser, googleLogin, showToast } from "../redux/actions/authActions";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const [step, setStep] = useState(1);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: "",
    contactNumber: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateStep1 = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Full name is required.";
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    } else if (!/[A-Z]/.test(form.password)) {
      nextErrors.password = "Password must include at least one uppercase letter.";
    } else if (!/[0-9]/.test(form.password)) {
      nextErrors.password = "Password must include at least one number.";
    }
    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (step === 1 && !validateStep1()) return;

    setSendingOtp(true);
    try {
      await api.post("/auth/send-otp", { email: form.email.trim() });
      dispatch(showToast("success", `Verification code sent to ${form.email}`));
      setStep(2);
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to send OTP. Please try again.";
      setErrors((prev) => ({ ...prev, email: msg }));
      dispatch(showToast("error", msg));
    } finally {
      setSendingOtp(false);
    }
  };

  const handleVerifyAndRegister = async (e) => {
    e.preventDefault();
    const res = await dispatch(
      registerUser({
        name: form.name.trim(),
        contactNumber: form.contactNumber.trim(),
        email: form.email.trim(),
        password: form.password,
        otp: otp.trim(),
        role: "patient",
      })
    );
    if (res?.ok === false) {
      setErrors({ otp: res.message || "Invalid or expired OTP." });
      return;
    }
    navigate("/profile");
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    const res = await dispatch(
      googleLogin({
        credential: credentialResponse.credential,
        role: "patient",
      })
    );
    if (res?.ok !== false) {
      navigate("/profile");
    }
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-md flex-col justify-center px-6 py-14">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-ink">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          {step === 1
            ? "Register as a patient to book appointments and manage reports."
            : `Enter the 6-digit code we sent to ${form.email}`}
        </p>
      </div>

      <div className="card p-6 sm:p-8">
        {step === 1 ? (
          <form onSubmit={handleSendOtp} noValidate className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Aditya Bhalla"
                required
                className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink">
                Contact Number <span className="text-rose-500">*</span>
              </label>
              <input
                type="tel"
                name="contactNumber"
                value={form.contactNumber}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                required
                className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className={`w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 ${
                  errors.email
                    ? "border-rose-400 focus:border-rose-500 focus:ring-rose-200"
                    : "border-border focus:border-brand focus:ring-brand/20"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink">
                Password <span className="text-rose-500">*</span>
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Min 8 chars, 1 uppercase, 1 number"
                required
                className={`w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 ${
                  errors.password
                    ? "border-rose-400 focus:border-rose-500 focus:ring-rose-200"
                    : "border-border focus:border-brand focus:ring-brand/20"
                }`}
              />
              {errors.password && (
                <p className="mt-1 text-xs text-rose-600">{errors.password}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink">
                Confirm Password <span className="text-rose-500">*</span>
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                required
                className={`w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 ${
                  errors.confirmPassword
                    ? "border-rose-400 focus:border-rose-500 focus:ring-rose-200"
                    : "border-border focus:border-brand focus:ring-brand/20"
                }`}
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-rose-600">{errors.confirmPassword}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={sendingOtp}
              className="btn-primary mt-2 w-full py-2.5"
            >
              {sendingOtp ? "Sending code..." : "Send Verification Code"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyAndRegister} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink">
                6-Digit Verification Code <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value.replace(/\D/g, ""));
                  if (errors.otp) setErrors((prev) => ({ ...prev, otp: "" }));
                }}
                placeholder="123456"
                required
                className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-center font-mono text-lg tracking-[0.4em] text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
              {errors.otp && (
                <p className="mt-1 text-xs text-rose-600">{errors.otp}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="btn-primary mt-2 w-full py-2.5"
            >
              {loading ? "Verifying..." : "Verify & Create Account"}
            </button>

            <div className="flex items-center justify-between pt-1 text-xs">
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setOtp("");
                  setErrors({});
                }}
                className="text-ink-muted hover:text-ink hover:underline"
              >
                &larr; Edit details
              </button>
              <button
                type="button"
                disabled={sendingOtp}
                onClick={handleSendOtp}
                className="font-medium text-brand hover:underline disabled:opacity-50"
              >
                {sendingOtp ? "Resending..." : "Resend code"}
              </button>
            </div>
          </form>
        )}

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs font-medium text-ink-subtle">OR</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() =>
              dispatch(showToast("error", "Google sign-up failed. Please try again."))
            }
            theme="outline"
            size="large"
            width="100%"
            text="continue_with"
          />
        </div>

        <p className="mt-6 text-center text-sm text-ink-muted">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-brand hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </section>
  );
}