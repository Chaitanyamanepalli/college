import React from "react";

export default function ProfileCard() {
  return (
    <section
      style={{
        display: "flex",
        backgroundColor: "#f8fafc",
        borderRadius: 20,
        padding: 24,
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 8px 24px rgba(37, 99, 235, 0.12)",
        marginBottom: 28,
        minHeight: 120,
      }}
    >
      <div style={{ maxWidth: 380 }}>
        <h2 style={{ fontWeight: "700", fontSize: 22, marginBottom: 10 }}>
          Your Profile
        </h2>
        <p style={{ fontSize: 15, color: "#374151", lineHeight: 1.4 }}>
          Hi Kate, You have completed{" "}
          <strong style={{ color: "#2563eb" }}>70%</strong> of your weekly
          targets. Keep learning with us like this.
        </p>
        <button
          style={{
            marginTop: 16,
            padding: "10px 20px",
            backgroundColor: "#fbbf24",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            fontWeight: 600,
            color: "#1f2937",
            fontSize: 16,
            boxShadow: "0 4px 8px rgba(251,191,36,0.4)",
          }}
          onClick={() => alert("Set Goals clicked")}
        >
          Set Goals
        </button>
      </div>
      <div>
        <img
          style={{ maxWidth: 150 }}
          src="https://cdn-icons-png.flaticon.com/512/2922/2922567.png"
          alt="Learning Illustration"
        />
      </div>
    </section>
  );
}
