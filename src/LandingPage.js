import React from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <h1>Welcome to College Portal</h1>
      <div style={{ marginTop: 50 }}>
        <button
          onClick={() => navigate("/user-login")}
          style={{ marginRight: 20, padding: "12px 30px" }}
        >
          User Login
        </button>
        <button
          onClick={() => navigate("/admin-login")}
          style={{ padding: "12px 30px" }}
        >
          Admin Login
        </button>
      </div>
    </div>
  );
}
