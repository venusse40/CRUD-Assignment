import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{
      backdropFilter: "blur(12px)",
      backgroundColor: "rgba(255,255,255,0.15)",
      borderBottom: "1px solid rgba(255,255,255,0.2)",
      padding: "14px 40px",
      display: "flex",
      alignItems: "center",
      gap: "24px",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <span style={{ color: "#fff", fontWeight: "800", fontSize: "20px", marginRight: "20px", letterSpacing: "1px" }}>
  📚 Story Manager
</span>
      <Link to="/" style={{ color: "#fff", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
        📖 Stories
      </Link>
      <Link to="/add" style={{ color: "#fff", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
        ✏️ Add Story
      </Link>

      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "16px" }}>
        {isAuthenticated ? (
          <>
            <span style={{ color: "#fff", fontSize: "14px", opacity: 0.9 }}>
              👋 Welcome back, <strong>{user?.email}</strong>
            </span>
            <button
              onClick={handleLogout}
              style={{
                padding: "7px 16px",
                backgroundColor: "rgba(239,68,68,0.8)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "13px",
                backdropFilter: "blur(4px)",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              style={{
                padding: "7px 16px",
                backgroundColor: "rgba(255,255,255,0.2)",
                color: "#fff",
                textDecoration: "none",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.3)",
                fontWeight: "600",
                fontSize: "13px",
              }}
            >
              Login
            </Link>
            <Link to="/register" className="border border-indigo-600 text-indigo-600 px-4 py-1.5 rounded-lg hover:bg-indigo-50 transition text-sm font-medium">Register</Link>
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}>
              👤 Guest User
            </span>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;