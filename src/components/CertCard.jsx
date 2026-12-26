import React, { useState, useRef } from "react";

export function CertCard({ cert }) {
  const [hovered, setHovered] = useState(false);
  const [imgErr, setImgErr] = useState(false);

  const displayImg = cert.badge && !imgErr ? cert.badge : null;

  const cardContent = (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--card-bg)",
        border: `1px solid ${hovered ? "var(--accent-color)" : "var(--card-border)"}`,
        borderRadius: 24,
        padding: "0",
        overflow: "hidden",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        transform: hovered ? "translateY(-10px)" : "none",
        boxShadow: hovered ? "0 20px 40px rgba(0,0,0,0.4)" : "none",
        display: "flex",
        flexDirection: "column",
        height: "100%"
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          paddingBottom: "60%",
          background: "rgba(0, 0, 0, 0.2)",
          overflow: "hidden",
          flexShrink: 0,
          borderBottom: "1px solid var(--card-border)"
        }}
      >
        {displayImg ? (
          <img
            src={displayImg}
            alt={cert.name}
            onError={() => setImgErr(true)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              padding: "24px",
              transition: "transform 0.5s ease",
              transform: hovered ? "scale(1.1)" : "scale(1)"
            }}
          />
        ) : (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            {typeof cert.fallback === "function"
              ? React.createElement(cert.fallback, { size: 48, color: cert.color || "var(--accent-color)" })
              : <span style={{ fontSize: 48 }}>{cert.fallback}</span>}
          </div>
        )}

      </div>

      {/* Card Info */}
      <div style={{ padding: "24px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <span
            style={{
              background: "rgba(245, 212, 66, 0.1)",
              color: "var(--accent-color)",
              fontSize: 10,
              fontWeight: 800,
              padding: "4px 12px",
              borderRadius: 6,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              border: "1px solid rgba(245, 212, 66, 0.1)"
            }}
          >
            {cert.tag}
          </span>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "var(--accent-color)",
              boxShadow: hovered ? "0 0 12px var(--accent-color)" : "none",
              transition: "box-shadow 0.3s"
            }}
          />
        </div>
        <h4
          style={{
            color: "#fff",
            fontSize: 16,
            fontWeight: 700,
            lineHeight: 1.4,
            margin: "0 0 8px",
            transition: "color 0.3s"
          }}
        >
          {cert.name}
        </h4>
        <p style={{
          color: "var(--text-secondary)",
          fontSize: 13,
          margin: 0,
          marginTop: "auto",
          fontWeight: 500
        }}>
          {cert.issuer}
        </p>
      </div>
    </div>
  );

  return cert.link ? (
    <a href={cert.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
      {cardContent}
    </a>
  ) : (
    cardContent
  );
}
