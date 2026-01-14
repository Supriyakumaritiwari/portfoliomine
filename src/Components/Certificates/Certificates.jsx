// src/Components/Certificates/Certificates.jsx
import React, { useState } from "react";
import "./Certificates.css";
import certificates from "./certificates_data";

const Certificates = () => {
  const [visibleCount, setVisibleCount] = useState(2);
  const [expandedIndex, setExpandedIndex] = useState(null);

  const handleShowMore = () => {
    setVisibleCount((prev) =>
      prev === certificates.length ? 2 : certificates.length
    );
  };

  // double click handler
  const handleExpand = (idx) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section className="certificates-section">
      <h2 className="section-title">My Certificates</h2>
      <div className="certificates-list">
        {certificates.slice(0, visibleCount).map((cert, idx) => (
          <div
            className={`certificate-card ${
              expandedIndex === idx ? "expanded" : ""
            }`}
            key={idx}
            onDoubleClick={() => handleExpand(idx)} // 👈 double click
          >
            <img
              src={cert.image}
              alt={cert.title}
              className="certificate-image"
            />
          </div>
        ))}
      </div>
      <button className="show-more-btn" onClick={handleShowMore}>
        {visibleCount === certificates.length ? "Show Less" : "Show More"}
      </button>
    </section>
  );
};

export default Certificates;
