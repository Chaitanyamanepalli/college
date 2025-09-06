import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ProfileCard from "../components/ProfileCard";
import MainContent from "../components/MainContent";

export default function UserDashboard({ user }) {
  const [activeSection, setActiveSection] = React.useState("Jobs");

  return (
    <div>
      <Navbar user={user} />
      <div style={{ display: "flex", height: "calc(100vh - 64px)" }}>
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        <main style={{ flex: 1, padding: 20, overflowY: "auto" }}>
          <ProfileCard />
          <MainContent activeSection={activeSection} />
        </main>
      </div>
    </div>
  );
}
