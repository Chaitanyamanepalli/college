import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === "admin123") { // simple password check
      navigate("/admin-dashboard");
    } else {
      alert("Invalid password");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: 40, maxWidth: 400, margin: "auto" }}>
      <h2>Admin Login</h2>
      <input
        type="password"
        placeholder="Enter Admin Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "20px 0", fontSize: 16 }}
      />
      <button type="submit" style={{ padding: "10px 20px", fontSize: 16 }}>
        Login
      </button>
    </form>
  );
}
