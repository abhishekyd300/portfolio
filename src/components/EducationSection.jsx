import React from "react";
import { FadeIn } from "./FadeIn";
import { SectionHead } from "./SectionHead";
import { LuGraduationCap, LuCalendar } from "react-icons/lu";

export function EducationSection() {
  const edu = [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Parul University",
      period: "2023 – 2027",
      cgpa: "7.85",
      status: "Ongoing",
      color: "var(--accent-color)",
      logo: LuGraduationCap,
      highlights: ["MERN Stack Development", "Data Structures & Algorithms", "Cloud Computing", "Database Management"],
    },
  ];

  return (
    <section id="education" style={{ padding: "0 clamp(1rem, 5vw, 4rem) 100px", maxWidth: 1200, margin: "0 auto" }}>
      <FadeIn>
        <SectionHead label="Academic Journey" title="Education" />
      </FadeIn>

      <div style={{ display: "flex", flexDirection: "column", gap: 24, marginTop: 40 }}>
        {edu.map((e, i) => (
          <FadeIn key={e.institution} delay={i * 0.1}>
            <div
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                borderRadius: 24,
                padding: "40px clamp(24px, 5vw, 48px)",
                position: "relative",
                overflow: "hidden",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
              }}
              onMouseEnter={(el) => {
                el.currentTarget.style.borderColor = "var(--accent-color)";
                el.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.4)";
              }}
              onMouseLeave={(el) => {
                el.currentTarget.style.borderColor = "var(--card-border)";
                el.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* background decorative element */}
              <div
                style={{
                  position: "absolute",
                  top: -60,
                  right: -60,
                  width: 240,
                  height: 240,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(245, 212, 66, 0.05) 0%, transparent 70%)",
                  pointerEvents: "none"
                }}
              />

              <div style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "flex-start" }}>
                {/* Left Info Column */}
                <div style={{ flex: 1, minWidth: 300 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 20 }}>
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 16,
                        background: "rgba(245, 212, 66, 0.1)",
                        border: "1px solid rgba(245, 212, 66, 0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--accent-color)",
                        flexShrink: 0
                      }}
                    >
                      {React.createElement(e.logo, { size: 32, strokeWidth: 1.8 })}
                    </div>
                    <div>
                      <h3
                        style={{
                          color: "#fff",
                          fontSize: 22,
                          fontWeight: 700,
                          margin: 0,
                          letterSpacing: "-0.01em"
                        }}
                      >
                        {e.degree}
                      </h3>
                      <p style={{ color: "var(--accent-color)", fontSize: 16, fontWeight: 600, margin: "6px 0 0" }}>{e.institution}</p>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
                    <span
                      style={{
                        background: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid var(--card-border)",
                        color: "var(--text-secondary)",
                        borderRadius: 10,
                        padding: "6px 14px",
                        fontSize: 13,
                        fontWeight: 600,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6
                      }}
                    >
                      <LuCalendar size={14} strokeWidth={2} /> {e.period}
                    </span>
                    <span
                      style={{
                        background: "rgba(245, 212, 66, 0.1)",
                        border: "1px solid rgba(245, 212, 66, 0.2)",
                        color: "var(--accent-color)",
                        borderRadius: 10,
                        padding: "6px 14px",
                        fontSize: 13,
                        fontWeight: 700
                      }}
                    >
                      CGPA: {e.cgpa}
                    </span>
                    <span
                      style={{
                        background: "rgba(34, 197, 94, 0.1)",
                        border: "1px solid rgba(34, 197, 94, 0.2)",
                        color: "#4ade80",
                        borderRadius: 10,
                        padding: "6px 14px",
                        fontSize: 13,
                        fontWeight: 700,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 7
                      }}
                    >
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: "#4ade80",
                          boxShadow: "0 0 8px #4ade80",
                          display: "inline-block"
                        }}
                      />
                      {e.status}
                    </span>
                  </div>
                </div>

                {/* Highlights Column */}
                <div style={{ flex: 1, minWidth: 280 }}>
                  <p
                    style={{
                      color: "rgba(255, 255, 255, 0.4)",
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: 16
                    }}
                  >
                    Key Specializations
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {e.highlights.map((h) => (
                      <span
                        key={h}
                        style={{
                          background: "rgba(255, 255, 255, 0.03)",
                          border: "1px solid var(--card-border)",
                          color: "var(--text-secondary)",
                          borderRadius: 10,
                          padding: "8px 16px",
                          fontSize: 13,
                          fontWeight: 500
                        }}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
