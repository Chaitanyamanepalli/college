import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserRegister() {
  const [regdNo, setRegdNo] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would normally send data to backend
    alert("Registration successful! Please login.");
    navigate("/user-login");
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: 40, maxWidth: 400, margin: "auto" }}>
      <h2>User Registration</h2>
      <label style={{ fontWeight: 600 }}>Registration Number</label>
      <input
        type="text"
        placeholder="Enter Registration Number"
        value={regdNo}
        onChange={(e) => setRegdNo(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "10px 0 20px 0", fontSize: 16 }}
        required
      />
      <label style={{ fontWeight: 600 }}>Email ID</label>
      <input
        type="email"
        placeholder="Enter Email ID"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "10px 0 20px 0", fontSize: 16 }}
        required
      />
      <label style={{ fontWeight: 600 }}>Phone Number</label>
      <input
        type="tel"
        placeholder="Enter Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "10px 0 20px 0", fontSize: 16 }}
        required
      />
      <button type="submit" style={{ padding: "10px 20px", fontSize: 16 }}>
        Register
      </button>
      <div style={{ marginTop: 16 }}>
        Already have an account?{' '}
        <span style={{ color: '#2563eb', cursor: 'pointer' }} onClick={() => navigate('/user-login')}>
          Login
        </span>
      </div>
    </form>
  );
}
