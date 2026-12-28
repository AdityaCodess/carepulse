import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { GoogleLogin } from "@react-oauth/google";
import api from "../services/api";
import {
  loginUser,
  googleLogin,
  verifyOtpLogin,
  showToast,
} from "../redux/actions/authActions";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const [mode, setMode] = useState("password"); // "password" | "otp"
  const [otpSent, setOtpSent] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    email: "",
    password: "",
    otp: "",
  });

  const redirectByRole = (role) => {
    navigate(role === "doctor" ? "/doctor" : "/dashboard");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name] || errors.form) {
      setErrors((prev) => ({ ...prev, [name]: "", form: "" }));
    }
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setOtpSent(false);
    setErrors({});
    setForm((prev) => ({ ...prev, password: "", otp: "" }));
  };

  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.password) {
      nextErrors.password = "Password is required.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const res = await dispatch(
      loginUser({ email: form.email.trim(), password: form.password })
    );

    if (res?.ok === false) {
      setErrors({ form: res.message || "Invalid email or password." });
      return;
    }

    redirectByRole(res?.user?.role);
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!EMAIL_REGEX.test(form.email.trim())) {
      setErrors({ email: "Please enter a valid email address." });
      return;
    }

    setSendingOtp(true);
    setErrors({});
    try {
      await api.post("/auth/send-otp", { email: form.email.trim() });
      dispatch(showToast("success", `Verification code sent to ${form.email.trim()}`));
      setOtpSent(true);
    } catch (err) {
      const msg =
        err.response?.data?.message || "Failed to send OTP. Please try again.";
      setErrors({ email: msg });
      dispatch(showToast("error", msg));
    } finally {
      setSendingOtp(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (form.otp.trim().length !== 6) {
      setErrors({ otp: "Please enter the 6-digit verification code." });
      return;
    }

    const res = await dispatch(
      verifyOtpLogin({ email: form.email.trim(), otp: form.otp.trim() })
    );

    if (res?.ok === false) {
      setErrors({ otp: res.message || "Invalid or expired OTP." });
      return;
    }

    redirectByRole(res?.user?.role);
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    const res = await dispatch(
      googleLogin({
        credential: credentialResponse.credential,
        role: "patient",
      })
    );
    if (res?.ok !== false) {
      redirectByRole(res?.user?.role);
    }
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-md flex-col justify-center px-6 py-14">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-ink">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Log in to manage your CarePulse appointments and reports.
        </p>
      </div>

      <div className="card p-6 sm:p-8">
        {/* Mode Switch */}
        <div className="mb-5 grid grid-cols-2 rounded-lg border border-border bg-surface p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => switchMode("password")}
            className={`rounded-md py-2 transition ${
              mode === "password"
                ? "bg-white text-ink shadow-sm"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Password
          </button>
          <button
            type="button"
            onClick={() => switchMode("otp")}
            className={`rounded-md py-2 transition ${
              mode === "otp"
                ? "bg-white text-ink shadow-sm"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Email OTP
          </button>
        </div>

        {mode === "password" ? (
          <form onSubmit={handlePasswordLogin} noValidate className="space-y-4">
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
                  errors.email || errors.form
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
                placeholder="Enter your password"
                required
                className={`w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 ${
                  errors.password || errors.form
                    ? "border-rose-400 focus:border-rose-500 focus:ring-rose-200"
                    : "border-border focus:border-brand focus:ring-brand/20"
                }`}
              />
              {errors.password && (
                <p className="mt-1 text-xs text-rose-600">{errors.password}</p>
              )}
              {errors.form && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {errors.form}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary mt-2 w-full py-2.5"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>
        ) : !otpSent ? (
          <form onSubmit={handleSendOtp} noValidate className="space-y-4">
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

            <button
              type="submit"
              disabled={sendingOtp}
              className="btn-primary mt-2 w-full py-2.5"
            >
              {sendingOtp ? "Sending code..." : "Get OTP"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} noValidate className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink">
                6-Digit Verification Code <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                name="otp"
                value={form.otp}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "");
                  setForm((prev) => ({ ...prev, otp: val }));
                  if (errors.otp) setErrors((prev) => ({ ...prev, otp: "" }));
                }}
                placeholder="123456"
                required
                className={`w-full rounded-lg border bg-surface px-3.5 py-2.5 text-center font-mono text-lg tracking-[0.4em] text-ink focus:outline-none focus:ring-2 ${
                  errors.otp
                    ? "border-rose-400 focus:border-rose-500 focus:ring-rose-200"
                    : "border-border focus:border-brand focus:ring-brand/20"
                }`}
              />
              {errors.otp && (
                <p className="mt-1 text-xs text-rose-600">{errors.otp}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || form.otp.length !== 6}
              className="btn-primary mt-2 w-full py-2.5"
            >
              {loading ? "Verifying..." : "Verify & Log in"}
            </button>

            <div className="flex items-center justify-between pt-1 text-xs">
              <button
                type="button"
                onClick={() => {
                  setOtpSent(false);
                  setForm((prev) => ({ ...prev, otp: "" }));
                  setErrors({});
                }}
                className="text-ink-muted hover:text-ink hover:underline"
              >
                &larr; Change email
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
              dispatch(showToast("error", "Google sign-in failed. Please try again."))
            }
            theme="outline"
            size="large"
            width="100%"
            text="continue_with"
          />
        </div>

        <p className="mt-6 text-center text-sm text-ink-muted">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="font-semibold text-brand hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </section>
  );
}