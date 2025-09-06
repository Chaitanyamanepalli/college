import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function UserLogin({ onLogin }) {
  const [regdNo, setRegdNo] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (regdNo.trim()) {
      // Check for admin credentials
      if (regdNo === "admin" && password === "admin123") {
        navigate("/admin-dashboard");
      } else {
        onLogin({ regdNo });
        navigate("/user-dashboard");
      }
    } else {
      alert("Please enter your registration number");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: 40, maxWidth: 400, margin: "auto" }}>
      <h2>User Login</h2>
      <label style={{ fontWeight: 600 }}>Registration Number</label>
      <input
        type="text"
        placeholder="Enter Registration Number"
        value={regdNo}
        onChange={(e) => setRegdNo(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "10px 0 20px 0", fontSize: 16 }}
        required
      />
      <label style={{ fontWeight: 600 }}>Password</label>
      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "10px 0 20px 0", fontSize: 16 }}
        required
      />
      <button type="submit" style={{ padding: "10px 20px", fontSize: 16 }}>
        Login
      </button>
    </form>
  );
}
