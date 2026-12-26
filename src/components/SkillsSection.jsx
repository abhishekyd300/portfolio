import React, { useState } from "react";
import { FadeIn } from "./FadeIn";
import { SectionHead } from "./SectionHead";
import { ICONS } from "./Icons";
import { skillCategories } from "../data/skills";
import { LuCodeXml } from "react-icons/lu";

function SkillChip({ item, color }) {
  const [hovered, setHovered] = useState(false);
  const Icon = ICONS[item];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        background: "var(--card-bg)",
        border: `1px solid ${hovered ? "var(--accent-color)" : "var(--card-border)"}`,
        borderRadius: 20,
        padding: "24px 20px",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        transform: hovered ? "translateY(-8px)" : "none",
        boxShadow: hovered ? "0 15px 30px rgba(0,0,0,0.4)" : "none",
        cursor: "default",
        flex: "1 1 140px",
        maxWidth: 180,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(255, 255, 255, 0.03)",
          borderRadius: "14px",
          transition: "all 0.3s ease",
          transform: hovered ? "scale(1.1)" : "none",
        }}
      >
        {Icon ? <Icon /> : <LuCodeXml size={32} color="var(--accent-color)" />}
      </div>
      <span
        style={{
          color: hovered ? "var(--accent-color)" : "#fff",
          fontSize: 14,
          fontWeight: 700,
          textAlign: "center",
          letterSpacing: "0.02em",
          transition: "color 0.3s ease"
        }}
      >
        {item}
      </span>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" style={{ padding: "100px clamp(1rem, 5vw, 4rem)", maxWidth: 1200, margin: "0 auto" }}>
      <FadeIn>
        <SectionHead label="Expertise" title="Technical Skills" />
      </FadeIn>

      <div style={{ display: "flex", flexDirection: "column", gap: 60 }}>
        {skillCategories.map((cat, idx) => (
          <FadeIn key={cat.cat} delay={idx * 0.1}>
            <div key={cat.cat}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
                <div style={{
                  width: 32,
                  height: 2,
                  background: "var(--accent-color)",
                  opacity: 0.5
                }} />
                <h3
                  style={{
                    color: "#fff",
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    margin: 0
                  }}
                >
                  {cat.cat}
                </h3>
              </div>

              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
                gap: 20
              }}>
                {cat.items.map((item) => (
                  <SkillChip key={item} item={item} color={cat.color} />
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

