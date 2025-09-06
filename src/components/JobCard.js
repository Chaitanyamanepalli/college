import React from "react";

export default function JobCard({ job, isInternship, onApplyToggle }) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: 14,
        boxShadow: "0 2px 12px rgba(24,61,255,0.10)",
        padding: "16px 20px",
        marginBottom: 14,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontWeight: "bold", fontSize: 18 }}>{job.title}</span>
        <span
          style={{
            fontSize: 13,
            background: isInternship ? "#fde68a" : "#d1fae5",
            color: isInternship ? "#b45309" : "#047857",
            padding: "4px 10px",
            borderRadius: 8,
          }}
        >
          {isInternship ? "Internship" : "Full-time"}
        </span>
      </div>
      <span style={{ color: "#667" }}>{job.company}</span>
      <div style={{ display: "flex", gap: 22, fontSize: 14, margin: "8px 0" }}>
        <span>📍 {job.location}</span>
        <span>
          {isInternship ? "Stipend" : "Salary"}: {isInternship ? job.stipend : job.salary}
        </span>
        <span>{job.category}</span>
      </div>
      <span style={{ color: "#74a3ff", fontSize: 13 }}>Posted: {job.posted}</span>

      <button
        onClick={() => onApplyToggle(job.id)}
        style={{
          marginTop: 12,
          padding: "8px 16px",
          borderRadius: 8,
          border: "none",
          cursor: "pointer",
          backgroundColor: job.applied ? "#94a3b8" : "#2563eb",
          color: "white",
          fontWeight: 600,
          fontSize: 14,
          alignSelf: "start",
        }}
      >
        {job.applied ? "Applied" : "Apply"}
      </button>
    </div>
  );
}
