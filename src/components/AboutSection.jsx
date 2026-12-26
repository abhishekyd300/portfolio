import React from "react";
import { FadeIn } from "./FadeIn";
import { SectionHead } from "./SectionHead";
import { LuLightbulb, LuRocket, LuCloud, LuHandshake } from "react-icons/lu";

export function AboutSection() {
  const traits = [
    { icon: LuLightbulb, label: "Problem Solver", desc: "300+ DSA problems on LeetCode" },
    { icon: LuRocket, label: "Full-Stack Dev", desc: "MERN stack end-to-end" },
    { icon: LuCloud, label: "Cloud Certified", desc: "AWS Cloud Practitioner" },
    { icon: LuHandshake, label: "Team Player", desc: "Public speaking & leadership" }
  ];

  return (
    <section id="about" style={{ padding: "100px clamp(1rem, 5vw, 4rem)", maxWidth: 1200, margin: "0 auto" }}>
      <FadeIn>
        <SectionHead label="Who I Am" title="About Me" />
      </FadeIn>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 60,
          alignItems: "center"
        }}
      >
        {/* Profile Image with Creative Frame */}
        <FadeIn dir="left">
          <div style={{ position: "relative", maxWidth: 450, margin: "0 auto" }}>
             {/* Decorative Background Shapes */}
             <div style={{
              position: "absolute",
              inset: "20px -20px -20px 20px",
              border: "2px solid var(--accent-color)",
              borderRadius: "40px",
              zIndex: 0,
              opacity: 0.3,
              transform: "rotate(-3deg)"
            }} />

            <div style={{
              position: "absolute",
              inset: "-15px 15px 15px -15px",
              background: "rgba(245, 212, 66, 0.05)",
              borderRadius: "40px",
              zIndex: 0,
              transform: "rotate(2deg)"
            }} />

            <img
              src="/profile-abhishek.png"
              alt="Abhishek Yadav"
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "32px",
                position: "relative",
                zIndex: 1,
                border: "1px solid var(--card-border)",
                background: "var(--card-bg)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
              }}
            />
          </div>
        </FadeIn>

        {/* Bio */}
        <FadeIn dir="right">
          <div>
            <h3
              style={{
                color: "var(--accent-color)",
                fontSize: "clamp(24px, 4vw, 30px)",
                fontWeight: 800,
                marginBottom: 24,
                letterSpacing: "-0.02em"
              }}
            >
              Passionate Developer & <br /> Creative Problem Solver
            </h3>

            <p style={{ color: "var(--text-secondary)", fontSize: 17, lineHeight: 1.8, marginBottom: 20 }}>
              I'm a Computer Science undergraduate at <span style={{ color: "#fff", fontWeight: 600 }}>Parul University</span>, specialized in building scalable web applications. My journey is driven by a deep curiosity for technology and a commitment to clean, efficient code.
            </p>

            <p style={{ color: "var(--text-secondary)", fontSize: 17, lineHeight: 1.8, marginBottom: 32 }}>
              Expert in the <span style={{ color: "#fff", fontWeight: 600 }}>MERN stack</span> and <span style={{ color: "#fff", fontWeight: 600 }}>AWS Cloud</span>, I bridge the gap between complex backend logic and intuitive frontend experiences.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
              {traits.map((t) => {
                const TraitIcon = t.icon;
                return (
                <div
                  key={t.label}
                  style={{
                    background: "var(--card-bg)",
                    border: "1px solid var(--card-border)",
                    borderRadius: 20,
                    padding: "24px",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--accent-color)";
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.background = "rgba(245, 212, 66, 0.03)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--card-border)";
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.background = "var(--card-bg)";
                  }}
                >
                  <div style={{ marginBottom: 12, color: "var(--accent-color)", display: "flex", alignItems: "center" }}>
                    <TraitIcon size={28} strokeWidth={1.8} />
                  </div>
                  <div style={{ color: "#fff", fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{t.label}</div>
                  <div style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: 13, lineHeight: 1.5 }}>{t.desc}</div>
                </div>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
