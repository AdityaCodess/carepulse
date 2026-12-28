import api from "../../services/api";

export const showToast = (type, message) => (dispatch) => {
  dispatch({ type: "SET_TOAST", payload: { type, message } });
  setTimeout(() => dispatch({ type: "CLEAR_TOAST" }), 3500);
};

const persistSession = (token, user) => {
  localStorage.setItem("carepulse_token", token);
  localStorage.setItem("carepulse_user", JSON.stringify(user));
};

export const registerUser = (formData) => async (dispatch) => {
  dispatch({ type: "AUTH_LOADING" });
  try {
    const { data } = await api.post("/auth/register", formData);
    persistSession(data.token, data.user);
    dispatch({ type: "AUTH_SUCCESS", payload: data });
    dispatch(showToast("success", "Account created successfully."));
    return { ok: true, user: data.user };
  } catch (err) {
    const message = err.response?.data?.message || "Registration failed.";
    dispatch({ type: "AUTH_ERROR", payload: message });
    dispatch(showToast("error", message));
    return { ok: false, message };
  }
};

export const loginUser = (credentials) => async (dispatch) => {
  dispatch({ type: "AUTH_LOADING" });
  try {
    const { data } = await api.post("/auth/login", credentials);
    persistSession(data.token, data.user);
    dispatch({ type: "AUTH_SUCCESS", payload: data });
    dispatch(showToast("success", "Logged in successfully."));
    return { ok: true, user: data.user };
  } catch (err) {
    const message = err.response?.data?.message || "Invalid email or password.";
    dispatch({ type: "AUTH_ERROR", payload: message });
    dispatch(showToast("error", message));
    return { ok: false, message };
  }
};

export const googleLogin = (credentialOrPayload, role = "patient") => async (dispatch) => {
  dispatch({ type: "AUTH_LOADING" });
  try {
    const payload =
      typeof credentialOrPayload === "string"
        ? { credential: credentialOrPayload, role }
        : { credential: credentialOrPayload.credential, role: credentialOrPayload.role || role };

    const { data } = await api.post("/auth/google", payload);
    persistSession(data.token, data.user);
    dispatch({ type: "AUTH_SUCCESS", payload: data });
    dispatch(showToast("success", "Signed in with Google."));
    return { ok: true, user: data.user };
  } catch (err) {
    const message = err.response?.data?.message || "Google sign-in failed.";
    dispatch({ type: "AUTH_ERROR", payload: message });
    dispatch(showToast("error", message));
    return { ok: false, message };
  }
};

export const sendOtp = (email) => async (dispatch) => {
  dispatch({ type: "AUTH_LOADING" });
  try {
    await api.post("/auth/send-otp", { email });
    dispatch({ type: "OTP_SENT" });
    dispatch(showToast("success", "Verification code sent to your email."));
    return true;
  } catch (err) {
    const message = err.response?.data?.message || "Could not send OTP.";
    dispatch({ type: "AUTH_ERROR", payload: message });
    dispatch(showToast("error", message));
    return false;
  }
};

export const verifyOtp = (email, otp) => async (dispatch) => {
  dispatch({ type: "AUTH_LOADING" });
  try {
    const { data } = await api.post("/auth/verify-otp", { email, otp });
    persistSession(data.token, data.user);
    dispatch({ type: "AUTH_SUCCESS", payload: data });
    dispatch(showToast("success", "Verified and logged in."));
    return { ok: true, user: data.user };
  } catch (err) {
    const message = err.response?.data?.message || "Invalid or expired OTP.";
    dispatch({ type: "AUTH_ERROR", payload: message });
    dispatch(showToast("error", message));
    return { ok: false, message };
  }
};

export const verifyOtpLogin = ({ email, otp }) => verifyOtp(email, otp);

export const updateProfile = (formData) => async (dispatch) => {
  dispatch({ type: "AUTH_LOADING" });
  try {
    const { data } = await api.put("/auth/profile", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    localStorage.setItem("carepulse_user", JSON.stringify(data.user));
    dispatch({ type: "PROFILE_UPDATED", payload: data.user });
    dispatch(showToast("success", "Profile updated."));
    return { ok: true, user: data.user };
  } catch (err) {
    const message = err.response?.data?.message || "Failed to update profile.";
    dispatch({ type: "AUTH_ERROR", payload: message });
    dispatch(showToast("error", message));
    return { ok: false, message };
  }
};

export const logoutUser = () => (dispatch) => {
  localStorage.removeItem("carepulse_token");
  localStorage.removeItem("carepulse_user");
  dispatch({ type: "AUTH_LOGOUT" });
  dispatch(showToast("success", "Logged out safely."));
};