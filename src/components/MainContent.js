import React, { useState } from "react";
import { jobs as initialJobs, internships as initialInternships, jobCategories } from "../data/mockData";
import JobCard from "./JobCard";

function FilterBar({ filter, setFilter }) {
  return (
    <div style={{ marginBottom: 18, display: "flex", gap: 16 }}>
      {jobCategories.map((cat) => (
        <button
          key={cat}
          onClick={() => setFilter(cat)}
          style={{
            padding: "6px 16px",
            borderRadius: 20,
            border: "none",
            cursor: "pointer",
            background: cat === filter ? "#2563eb" : "#e0e7ff",
            color: cat === filter ? "white" : "#2563eb",
            fontWeight: cat === filter ? 700 : 500,
            fontSize: 15,
            transition: "background 0.2s",
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default function MainContent({ activeSection }) {
  const [filter, setFilter] = useState("All");
  const [jobs, setJobs] = useState(initialJobs);
  const [internships, setInternships] = useState(initialInternships);

  const isInternship = activeSection === "Internships";
  const data = isInternship ? internships : jobs;

  const filteredData =
    filter === "All"
      ? data
      : data.filter((item) => item.category === filter);

  const onApplyToggle = (id) => {
    if (isInternship) {
      setInternships(prev =>
        prev.map(job =>
          job.id === id ? { ...job, applied: !job.applied } : job
        )
      );
    } else {
      setJobs(prev =>
        prev.map(job =>
          job.id === id ? { ...job, applied: !job.applied } : job
        )
      );
    }
  };

  return (
    <section>
      <h2 style={{ fontWeight: 600, marginBottom: 10 }}>
        {activeSection}
      </h2>
      <FilterBar filter={filter} setFilter={setFilter} />
      <div>
        {filteredData.length === 0 ? (
          <p style={{ color: "#aaa", marginTop: 24 }}>
            No {activeSection.toLowerCase()} found in this category.
          </p>
        ) : (
          filteredData.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isInternship={isInternship}
              onApplyToggle={onApplyToggle}
            />
          ))
        )}
      </div>
    </section>
  );
}
