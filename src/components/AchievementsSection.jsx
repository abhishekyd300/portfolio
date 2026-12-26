import React from "react";
import { FadeIn } from "./FadeIn";
import { SectionHead } from "./SectionHead";
import { CertCard } from "./CertCard";
import { achievements } from "../data/achievements";
import { certifications } from "../data/certifications";

export function AchievementsSection() {
  return (
    <section id="achievements" style={{ padding: "0 clamp(1rem, 5vw, 4rem) 100px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <SectionHead label="Track Record" title="Achievements" />
        </FadeIn>

        {/* Achievements Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24, marginBottom: 100 }}>
          {achievements.map((a, i) => (
            <FadeIn key={a.label} delay={i * 0.1}>
              <div
                style={{
                  background: "var(--card-bg)",
                  border: "1px solid var(--card-border)",
                  borderRadius: 24,
                  padding: "40px 24px",
                  textAlign: "center",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  position: "relative",
                  overflow: "hidden"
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
                {/* Decorative glow */}
                <div style={{
                  position: "absolute",
                  top: "-20px",
                  right: "-20px",
                  width: 60,
                  height: 60,
                  background: "var(--accent-color)",
                  filter: "blur(40px)",
                  opacity: 0.1,
                  borderRadius: "50%"
                }} />

                <div style={{ display: "flex", justifyContent: "center", color: "var(--accent-color)", marginBottom: 16 }}>
                  {React.createElement(a.icon, { size: 36, strokeWidth: 1.8 })}
                </div>
                <div
                  style={{
                    fontSize: 42,
                    fontWeight: 800,
                    color: "var(--accent-color)",
                    letterSpacing: "-0.04em",
                    lineHeight: 1
                  }}
                >
                  {a.value}
                </div>
                <div style={{
                  color: "var(--text-secondary)",
                  fontSize: 14,
                  marginTop: 12,
                  lineHeight: 1.5,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em"
                }}>
                  {a.label}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Certifications Sub-Section */}
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <span style={{
              color: "var(--accent-color)",
              fontSize: 14,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              fontWeight: 800,
              background: "rgba(245, 212, 66, 0.05)",
              padding: "6px 16px",
              borderRadius: "30px",
              border: "1px solid rgba(245, 212, 66, 0.2)"
            }}>
              Credentials
            </span>
            <h3
              style={{
                color: "#fff",
                fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                fontWeight: 800,
                margin: "24px 0 12px",
                letterSpacing: "-0.02em"
              }}
            >
              Professional Certifications
            </h3>
            <p style={{ color: "var(--text-secondary)", fontSize: 16, maxWidth: 600, margin: "0 auto" }}>
              My professional credentials and specialized training in Cloud Computing and Web Development.
            </p>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
          {certifications.map((cert, i) => (
            <FadeIn key={cert.id} delay={i * 0.09}>
              <CertCard cert={cert} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
