import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import UserLogin from "./pages/UserLogin";
import AdminLogin from "./pages/AdminLogin";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import UserRegister from "./pages/UserRegister";
import AdminRegister from "./pages/AdminRegister";

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/user-login"
          element={<UserLogin onLogin={(user) => setCurrentUser(user)} />}
        />
  <Route path="/user-register" element={<UserRegister />} />
        <Route path="/admin-login" element={<AdminLogin />} />
  <Route path="/admin-register" element={<AdminRegister />} />
        <Route
          path="/user-dashboard"
          element={
            currentUser ? (
              <UserDashboard user={currentUser} />
            ) : (
              <Navigate to="/user-login" replace />
            )
          }
        />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
