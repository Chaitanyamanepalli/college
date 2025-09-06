import React from "react";

export default function Navbar({ user, onLoginClick, onLogout }) {
  return (
    <header
      style={{
        width: "100%",
        height: 64,
        background: "white",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 100,
        padding: "0 36px 0 0"
      }}
    >
      {/* Sliding marquee text */}
      <div style={{
        flex: 1,
        overflow: "hidden",
        height: 30,
        display: "flex",
        alignItems: "center",
      }}>
        <div className="sliding-text">
          Welcome to SRKR CSE Dept
        </div>
      </div>
      {/* Login or User Info */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        minWidth: 180,
        justifyContent: "flex-end"
      }}>
        {!user ? (
          <button
            onClick={onLoginClick}
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: 8,
              padding: "8px 18px",
              fontWeight: 600,
              cursor: "pointer",
              fontSize: 15,
              boxShadow: "0 2px 10px rgba(37,99,235,0.08)"
            }}
          >
            Login
          </button>
        ) : (
          <>
            <span style={{ fontWeight: 600, color: "#2563eb" }}>{user.regdNo}</span>
            <img
              src="https://cdn-icons-png.flaticon.com/512/2922/2922567.png"
              alt="User"
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #2563eb",
              }}
            />
            <button
              onClick={onLogout}
              style={{
                background: "#f3f4f6",
                color: "#2563eb",
                border: "none",
                borderRadius: 8,
                padding: "6px 15px",
                fontWeight: 600,
                cursor: "pointer",
                fontSize: 14,
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}
