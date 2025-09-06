import React from "react";

export default function MenuItem({ item, active, onClick }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "12px 16px",
        marginBottom: 10,
        borderRadius: 8,
        cursor: "pointer",
        backgroundColor: active ? "#2563eb" : "#1642f600",
        fontWeight: active ? 700 : 600,
        color: "white",
        transition: "background-color 0.3s",
      }}
      onClick={onClick}
      onMouseEnter={(e) => {
        if (!active) e.currentTarget.style.backgroundColor = "#1642f6aa";
      }}
      onMouseLeave={(e) => {
        if (!active) e.currentTarget.style.backgroundColor = "#1642f600";
      }}
    >
      <span style={{ marginRight: 14, fontSize: 18 }}>{item.icon}</span>
      <span>{item.name}</span>
    </div>
  );
}
