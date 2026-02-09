import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import API from "../services/api";
import "./LoginPage.css";

function LoginPage() {
  const navigate = useNavigate();

  // ✅ Google Login Success
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      await API.post("/auth/google-login", {
        token: credentialResponse.credential
      });

      // session created by backend
      navigate("/dashboard");
    } catch (error) {
      alert("Google login failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login to Classroom 📚</h2>

        {/* ✅ GOOGLE LOGIN */}
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => alert("Google Login Failed")}
        />

        {/* OPTIONAL: Signup hint */}
        <p style={{ marginTop: "20px" }}>
          New here? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
