import { GoogleLogin } from "@react-oauth/google";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { googleLogin, showToast } from "../../redux/actions/authActions";

export default function GoogleLoginButton({ role = "patient" }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSuccess = async (credentialResponse) => {
    const user = await dispatch(googleLogin(credentialResponse.credential, role));
    if (user) {
      navigate(user.role === "doctor" ? "/doctor/dashboard" : "/profile");
    }
  };

  return (
    <div className="flex w-full justify-center">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => dispatch(showToast("error", "Google sign-in was cancelled."))}
        theme="outline"
        size="large"
        shape="rectangular"
        width="320"
        text="continue_with"
      />
    </div>
  );
}