import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const showMessage = (text, color) => {
    setMessage({ text, color });
    setTimeout(() => setMessage(null), 3000);
  };

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      login(data.accessToken, { email });
      showMessage("✅ Login successful! Redirecting...", "#22c55e");
      setTimeout(() => navigate("/"), 1500);
    },
    onError: () => {
      showMessage("❌ Invalid email or password.", "#ef4444");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    loginMutation.mutate({ email, password });
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh", padding: "20px" }}>
      <div style={{
        backdropFilter: "blur(16px)",
        backgroundColor: "rgba(0,0,0,0.5)",
        border: "1px solid rgba(255,255,255,0.25)",
        borderRadius: "20px",
        padding: "40px",
        width: "100%",
        maxWidth: "400px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
      }}>
        <h2 style={{ color: "#fff", textAlign: "center", marginBottom: "8px", fontSize: "28px", fontWeight: "700" }}>
          👋 Welcome Back
        </h2>
        <p style={{ color: "rgba(255,255,255,0.7)", textAlign: "center", marginBottom: "28px", fontSize: "14px" }}>
          Sign in to continue
        </p>

        {message && (
          <div style={{
            padding: "12px 16px", marginBottom: "16px",
            backgroundColor: message.color, color: "#fff",
            borderRadius: "8px", fontSize: "14px",
            fontWeight: "500", textAlign: "center",
          }}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              display: "block", width: "100%", marginBottom: "14px",
              padding: "12px 16px", borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.3)",
              backgroundColor: "rgba(255,255,255,0.15)",
              color: "#fff", fontSize: "14px", outline: "none",
            }}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              display: "block", width: "100%", marginBottom: "24px",
              padding: "12px 16px", borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.3)",
              backgroundColor: "rgba(255,255,255,0.15)",
              color: "#fff", fontSize: "14px", outline: "none",
            }}
          />

          <button
            type="submit"
            disabled={loginMutation.isPending}
            style={{
              width: "100%", padding: "12px",
              backgroundColor: "rgba(99,102,241,0.8)",
              color: "#fff", border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "10px", cursor: "pointer",
              fontSize: "15px", fontWeight: "700",
              backdropFilter: "blur(4px)",
            }}
          >
            {loginMutation.isPending ? "Signing in..." : "Login"}
          </button>
        </form>

        <p style={{ color: "rgba(255,255,255,0.6)", textAlign: "center", marginTop: "20px", fontSize: "14px" }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "#a5b4fc", fontWeight: "600", textDecoration: "none" }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;