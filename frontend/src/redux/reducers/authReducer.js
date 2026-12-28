const initialState = {
  user: JSON.parse(localStorage.getItem("carepulse_user")) || null,
  token: localStorage.getItem("carepulse_token") || null,
  loading: false,
  error: null,
  otpSent: false,
  toast: null, // { type: 'success' | 'error', message: string }
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case "AUTH_LOADING":
      return { ...state, loading: true, error: null };
    case "AUTH_SUCCESS":
      return {
        ...state,
        loading: false,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
        otpSent: false,
      };
    case "PROFILE_UPDATED":
      return {
        ...state,
        loading: false,
        user: action.payload,
        error: null,
      };
    case "OTP_SENT":
      return { ...state, loading: false, otpSent: true, error: null };
    case "AUTH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "AUTH_LOGOUT":
      return {
        ...state,
        user: null,
        token: null,
        loading: false,
        error: null,
        otpSent: false,
      };
    case "SET_TOAST":
      return { ...state, toast: action.payload };
    case "CLEAR_TOAST":
      return { ...state, toast: null };
    default:
      return state;
  }
}