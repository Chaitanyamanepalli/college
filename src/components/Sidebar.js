import React from "react";
import MenuItem from "./MenuItem";

const menuItems = [
  { name: "Jobs", icon: "🏢" },
  { name: "Internships", icon: "🎓" },
];

export default function Sidebar({ activeSection, setActiveSection }) {
  return (
    <aside
      style={{
        width: 220,
        backgroundColor: "#0946f6",
        color: "white",
        display: "flex",
        flexDirection: "column",
        padding: "30px 20px",
        borderTopLeftRadius: 20,
        borderBottomLeftRadius: 20,
      }}
    >
      <div style={{ marginBottom: 40, fontWeight: "bold", fontSize: 22 }}>
        College Portal
      </div>
      <nav style={{ flex: 1 }}>
        {menuItems.map((item) => (
          <MenuItem
            key={item.name}
            item={item}
            active={activeSection === item.name}
            onClick={() => setActiveSection(item.name)}
          />
        ))}
      </nav>
      <div style={{ fontSize: 14, opacity: 0.7, marginTop: "auto" }}>
        Semester 2 of 3
        <div
          style={{
            height: 6,
            backgroundColor: "#dbeafe",
            borderRadius: 6,
            marginTop: 8,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "65%",
              height: "100%",
              backgroundColor: "#2563eb",
            }}
          />
        </div>
      </div>
    </aside>
  );
}
