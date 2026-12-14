import React from "react";

export function SectionHead({ label, title, color = "var(--accent-color)" }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 60 }}>
      <span
        style={{
          color,
          fontSize: 14,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          fontWeight: 800,
          background: "rgba(245, 212, 66, 0.05)",
          padding: "6px 16px",
          borderRadius: "30px",
          border: `1px solid ${color === "var(--accent-color)" ? "rgba(245, 212, 66, 0.2)" : "rgba(255,255,255,0.1)"}`,
        }}
      >
        {label}
      </span>
      <h2
        style={{
          fontSize: "clamp(2rem, 5vw, 3rem)",
          fontWeight: 800,
          color: "#fff",
          margin: "20px 0 0",
          letterSpacing: "-0.02em"
        }}
      >
        {title}
      </h2>
      <div style={{
        width: 60,
        height: 4,
        background: color,
        margin: "16px auto 0",
        borderRadius: 2
      }} />
    </div>
  );
}
