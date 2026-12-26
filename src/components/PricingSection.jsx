import React from "react";
import { FadeIn } from "./FadeIn";
import { SectionHead } from "./SectionHead";
import { LuCheck } from "react-icons/lu";

export function PricingSection() {
  const pricing = [
    {
      id: 1,
      name: "BASIC",
      price: "$15",
      period: "/hour",
      tagline: "Have a Ready Design to build? or Small Budget.",
      features: ["Social Marketing", "Full Stack Developer", "Product Design", "Branding Identity", "Web Design"],
      btnText: "Buy Now",
      btnBg: "#fd6e0a",
      btnColor: "#050714",
      highlighted: false,
    },
    {
      id: 2,
      name: "STANDARD",
      price: "$100",
      period: "/hour",
      tagline: "Have a Ready Design to build? or Medium Budget.",
      features: ["Social Marketing", "Full Stack Developer", "Product Design", "Branding Identity", "Web Design"],
      btnText: "Buy Now",
      btnBg: "#fd6e0a",
      btnColor: "#050714",
      highlighted: true,
    },
    {
      id: 3,
      name: "PREMIUM",
      price: "$400",
      period: "/fixed",
      tagline: "Have a Ready Design to build? or Small Budget.",
      features: ["Social Marketing", "Full Stack Developer", "Product Design", "Branding Identity", "Web Design"],
      btnText: "Buy Now",
      btnBg: "#fd6e0a",
      btnColor: "#050714",
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" style={{ padding: "100px clamp(1rem, 5vw, 4rem)", maxWidth: 1200, margin: "0 auto" }}>
      <FadeIn>
        <SectionHead label="My Pricing" title="Amazing Pricing For your Works" />
      </FadeIn>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "center", alignItems: "stretch" }}>
        {pricing.map((p) => (
          <div
            key={p.id}
            style={{
              background: "var(--card-bg)",
              border: p.highlighted ? "1px solid var(--accent-color)" : "1px solid var(--card-border)",
              borderRadius: 24,
              padding: "40px 32px",
              minWidth: 280,
              maxWidth: 320,
              flex: 1,
              position: "relative",
              overflow: "hidden",
              transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
              display: "flex",
              flexDirection: "column",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.4)";
              e.currentTarget.style.borderColor = "var(--accent-color)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.borderColor = p.highlighted ? "var(--accent-color)" : "var(--card-border)";
            }}
          >
            {p.highlighted && (
              <div style={{ position: "absolute", top: 16, right: 16, background: "var(--accent-color)", color: "var(--bg-color)", padding: "4px 12px", borderRadius: 8, fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Popular
              </div>
            )}
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <span style={{ fontSize: 12, color: "var(--accent-color)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12, display: "block" }}>
                {p.name}
              </span>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 4, marginBottom: 8 }}>
                <span style={{ fontSize: 48, fontWeight: 800, color: "#fff", fontFamily: "'Outfit', sans-serif" }}>
                  {p.price}
                </span>
                <span style={{ fontSize: 16, color: "var(--text-secondary)", fontWeight: 500 }}>{p.period}</span>
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: 13, lineHeight: 1.6, margin: 0 }}>{p.tagline}</p>
            </div>

            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12, marginBottom: 30 }}>
              {p.features.map((f) => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "var(--text-secondary)" }}>
                  <span style={{ width: 16, height: 16, borderRadius: "50%", background: "rgba(245, 212, 66, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "var(--accent-color)" }}>
                    <LuCheck size={11} strokeWidth={3} />
                  </span>
                  {f}
                </div>
              ))}
            </div>

            <a
              href="mailto:abhishekyd300@gmail.com"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                background: p.highlighted ? "var(--accent-color)" : "rgba(255, 255, 255, 0.05)",
                color: p.highlighted ? "var(--bg-color)" : "#fff",
                border: "none",
                padding: "14px 24px",
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 700,
                textDecoration: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.02)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
              }}
            >
              Get Started
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
