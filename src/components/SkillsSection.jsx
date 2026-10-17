import React, { useState } from "react";
import { SectionHead } from "./SectionHead";
import { ICONS } from "./Icons";
import { skillCategories } from "../data/skills";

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
        gap: 14,
        background: hovered ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.03)",
        border: `1px solid ${hovered ? color : "rgba(255, 255, 255, 0.08)"}`,
        borderRadius: 18,
        padding: "24px 22px",
        transition: "all 0.25s ease",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? `0 0 18px ${color}80, 0 0 35px ${color}30` : "none",
        cursor: "default",
        minWidth: 115
      }}
    >
      <div
        className="skill-chip-icon"
        style={{
          width: 48,
          height: 48,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        {Icon ? <Icon /> : <span style={{ fontSize: 36 }}>💻</span>}
      </div>
      <span
        style={{
          color: "#fff",
          fontSize: 14,
          fontWeight: 700,
          textAlign: "center",
          letterSpacing: "0.02em",
          whiteSpace: "nowrap"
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
      <SectionHead label="Expertise" title="Technical Skills" />

      <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
        {skillCategories.map((cat) => (
          <div key={cat.cat}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
              <div style={{ width: 4, height: 26, borderRadius: 4, background: cat.color, flexShrink: 0 }} />
              <span
                style={{
                  color: cat.color,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase"
                }}
              >
                {cat.cat}
              </span>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
              {cat.items.map((item) => (
                <SkillChip key={item} item={item} color={cat.color} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

