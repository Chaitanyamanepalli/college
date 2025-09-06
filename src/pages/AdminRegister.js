import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminRegister() {
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would normally send data to backend
    alert("Admin registration successful! Please login.");
    navigate("/admin-login");
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: 40, maxWidth: 400, margin: "auto" }}>
      <h2>Admin Registration</h2>
      <input
        type="text"
        placeholder="Enter Admin ID"
        value={adminId}
        onChange={(e) => setAdminId(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "20px 0", fontSize: 16 }}
        required
      />
      <input
        type="password"
        placeholder="Create Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "20px 0", fontSize: 16 }}
        required
      />
      <button type="submit" style={{ padding: "10px 20px", fontSize: 16 }}>
        Register
      </button>
      <div style={{ marginTop: 16 }}>
        Already have an account?{' '}
        <span style={{ color: '#2563eb', cursor: 'pointer' }} onClick={() => navigate('/admin-login')}>
          Login
        </span>
      </div>
    </form>
  );
}
