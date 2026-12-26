import React from "react";
import { FadeIn } from "./FadeIn";
import { SectionHead } from "./SectionHead";
import { projects } from "../data/projects";

export function ProjectsSection() {
  return (
    <section id="projects" style={{ padding: "100px clamp(1rem, 5vw, 4rem)", maxWidth: 1200, margin: "0 auto" }}>
      <FadeIn>
        <SectionHead label="My Work" title="Featured Projects" />
      </FadeIn>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: 32 }}>
        {projects.map((p, i) => (
          <FadeIn key={p.title} delay={i * 0.1}>
            <div
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                borderRadius: 24,
                overflow: "hidden",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent-color)";
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--card-border)";
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Project Header/Icon Area */}
              <div style={{
                height: 200,
                background: `linear-gradient(135deg, ${p.color}22 0%, var(--card-bg) 100%)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: p.color,
                borderBottom: "1px solid var(--card-border)"
              }}>
                {p.image ? (
                  <img
                    src={p.image}
                    alt={`${p.title} logo`}
                    style={{
                      width: 112,
                      height: 112,
                      objectFit: "contain",
                      filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.4))",
                    }}
                  />
                ) : (
                  React.createElement(p.icon, { size: 72, strokeWidth: 1.5 })
                )}
              </div>

              {/* Project Content */}
              <div style={{ padding: "32px", flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                  {p.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      color: "var(--accent-color)",
                      background: "rgba(245, 212, 66, 0.1)",
                      padding: "4px 10px",
                      borderRadius: "6px",
                      border: "1px solid rgba(245, 212, 66, 0.1)"
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 style={{ color: "#fff", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>{p.title}</h3>
                <p style={{ color: "var(--accent-color)", fontSize: 14, fontWeight: 600, marginBottom: 16 }}>{p.subtitle}</p>

                <p style={{
                  color: "var(--text-secondary)",
                  fontSize: 14,
                  lineHeight: 1.6,
                  marginBottom: 24,
                  flex: 1
                }}>
                  {p.bullets[0]} {/* Showing first bullet as short description */}
                </p>

                <div style={{ display: "flex", gap: 12 }}>
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      flex: 1,
                      background: "var(--accent-color)",
                      color: "var(--bg-color)",
                      textDecoration: "none",
                      padding: "12px",
                      borderRadius: "10px",
                      fontSize: 14,
                      fontWeight: 700,
                      textAlign: "center",
                      transition: "all 0.2s"
                    }}
                  >
                    Live Demo
                  </a>
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      flex: 1,
                      background: "rgba(255,255,255,0.05)",
                      color: "#fff",
                      border: "1px solid rgba(255,255,255,0.1)",
                      textDecoration: "none",
                      padding: "12px",
                      borderRadius: "10px",
                      fontSize: 14,
                      fontWeight: 700,
                      textAlign: "center",
                      transition: "all 0.2s"
                    }}
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
