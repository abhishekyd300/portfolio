import React from "react";
import { FadeIn } from "./FadeIn";
import { SectionHead } from "./SectionHead";
import { LuPhone, LuMail, LuTrendingUp } from "react-icons/lu";

export function WorkflowSection() {
  const steps = [
    {
      id: 1,
      icon: LuPhone,
      title: "Send up your project",
      desc: "Continually transition services via best of intellectual capital. Collaboratively visionary convergence via.",
    },
    {
      id: 2,
      icon: LuMail,
      title: "Get it delivered on time",
      desc: "Continually transition services via best of intellectual capital. Collaboratively visionary convergence via.",
    },
    {
      id: 3,
      icon: LuTrendingUp,
      title: "Take on more clients",
      desc: "Continually transition services via best of intellectual capital. Collaboratively visionary convergence via.",
    },
  ];

  return (
    <section id="workflow" style={{ padding: "100px clamp(1rem, 5vw, 4rem)", maxWidth: 1200, margin: "0 auto" }}>
      <FadeIn>
        <SectionHead label="My Workflow" title="3 Easy Steps To Work With Me" />
      </FadeIn>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 }}>
        {steps.map((step) => (
          <FadeIn key={step.id}>
            <div
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                borderRadius: 24,
                padding: "40px 32px",
                height: "100%",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.borderColor = "var(--accent-color)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.borderColor = "var(--card-border)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "20px",
                  background: "rgba(245, 212, 66, 0.1)",
                  border: "1px solid rgba(245, 212, 66, 0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent-color)",
                  marginBottom: 24,
                }}
              >
                {React.createElement(step.icon, { size: 30, strokeWidth: 1.8 })}
              </div>
              <h4 style={{ color: "#fff", fontSize: 18, fontWeight: 700, margin: "0 0 16px" }}>
                {step.title}
              </h4>
              <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7, margin: 0 }}>
                {step.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

export function NewsletterSection() {
  return (
    <section id="newsletter" style={{ padding: "100px clamp(1rem, 5vw, 4rem)", maxWidth: 1200, margin: "0 auto" }}>
      <FadeIn>
        <div style={{
          background: "var(--card-bg)",
          border: "1px solid var(--accent-color)",
          borderRadius: 24,
          padding: "60px 40px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden"
        }}>
          <span style={{ color: "var(--accent-color)", fontSize: 14, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16, display: "block" }}>
            Let's talk
          </span>
          <h2 style={{ color: "#fff", fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 800, margin: "0 0 32px", lineHeight: 1.3 }}>
            Let's make something<br />amazing together.
          </h2>
          <form
            style={{
              display: "flex",
              gap: 12,
              maxWidth: 500,
              margin: "0 auto",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Email Address"
              required
              style={{
                flex: 1,
                minWidth: 240,
                padding: "16px 24px",
                borderRadius: 12,
                border: "1px solid var(--card-border)",
                background: "rgba(255, 255, 255, 0.03)",
                color: "#fff",
                fontSize: 14,
                outline: "none",
                transition: "border-color 0.3s",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent-color)"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "var(--card-border)"; }}
            />
            <button
              type="submit"
              style={{
                background: "var(--accent-color)",
                color: "var(--bg-color)",
                border: "none",
                padding: "16px 32px",
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.02)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; }}
            >
              Join Now
            </button>
          </form>
        </div>
      </FadeIn>
    </section>
  );
}
