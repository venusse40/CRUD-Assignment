import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { verifyEmail } from "../services/authService";

function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState(null);

  const showMessage = (text, color) => {
    setMessage({ text, color });
    setTimeout(() => setMessage(null), 3000);
  };

  const verifyMutation = useMutation({
    mutationFn: verifyEmail,
    onSuccess: () => {
      showMessage("✅ Email verified! Redirecting to login...", "#22c55e");
      setTimeout(() => navigate("/login"), 2000);
    },
    onError: (err) => {
      showMessage(err.response?.data?.error || "❌ Invalid or expired code.", "#ef4444");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    verifyMutation.mutate({ email, otp });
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
          📧 Verify Email
        </h2>
        <p style={{ color: "rgba(255,255,255,0.7)", textAlign: "center", marginBottom: "28px", fontSize: "14px" }}>
          Enter the 6-digit code sent to your email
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
          <label style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px", marginBottom: "6px", display: "block" }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            style={{
              display: "block", width: "100%", marginBottom: "14px",
              padding: "12px 16px", borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.3)",
              backgroundColor: "rgba(255,255,255,0.15)",
              color: "#fff", fontSize: "14px", outline: "none",
            }}
          />

          <label style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px", marginBottom: "6px", display: "block" }}>
            Verification Code
          </label>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter 6-digit code"
            maxLength={6}
            required
            style={{
              display: "block", width: "100%", marginBottom: "24px",
              padding: "12px 16px", borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.3)",
              backgroundColor: "rgba(255,255,255,0.15)",
              color: "#fff", fontSize: "20px", outline: "none",
              textAlign: "center", letterSpacing: "8px", fontWeight: "700",
            }}
          />

          <button
            type="submit"
            disabled={verifyMutation.isPending}
            style={{
              width: "100%", padding: "12px",
              backgroundColor: "rgba(99,102,241,0.8)",
              color: "#fff", border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "10px", cursor: "pointer",
              fontSize: "15px", fontWeight: "700",
              backdropFilter: "blur(4px)",
            }}
          >
            {verifyMutation.isPending ? "Verifying..." : "Verify Email"}
          </button>
        </form>

        <p style={{ color: "rgba(255,255,255,0.6)", textAlign: "center", marginTop: "20px", fontSize: "14px" }}>
          Already verified?{" "}
          <Link to="/login" style={{ color: "#a5b4fc", fontWeight: "600", textDecoration: "none" }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default VerifyEmail;