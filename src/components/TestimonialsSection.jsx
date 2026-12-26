import React from "react";
import { FadeIn } from "./FadeIn";
import { SectionHead } from "./SectionHead";
import { LuHouse } from "react-icons/lu";
import { FaStar } from "react-icons/fa";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Savitri PG House Team",
      role: "Client / PG Owner",
      rating: 5,
      icon: LuHouse,
      text: "Abhishek developed a highly efficient CRM for our PG management. The system is intuitive, handles our rent tracking seamlessly, and has greatly reduced our manual workload. Highly recommended for custom business solutions!",
    },
  ];

  const stars = (count) => (
    <div style={{ display: "inline-flex", gap: 4 }}>
      {Array.from({ length: count }, (_, i) => (
        <FaStar key={i} size={15} color="var(--accent-color)" />
      ))}
    </div>
  );

  return (
    <section id="testimonials" style={{ padding: "100px clamp(1rem, 5vw, 4rem)", maxWidth: 1200, margin: "0 auto" }}>
      <FadeIn>
        <SectionHead label="Testimonials" title="What My Clients Say" />
      </FadeIn>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32, justifyContent: "center" }}>
        {testimonials.map((t, i) => (
          <FadeIn key={t.name} delay={i * 0.1}>
            <div
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                borderRadius: 24,
                padding: "32px",
                height: "100%",
                maxWidth: 500,
                margin: "0 auto",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                display: "flex",
                flexDirection: "column"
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
              <div style={{ marginBottom: 20 }}>
                {stars(t.rating)}
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: 16, lineHeight: 1.8, marginBottom: 28, flex: 1, fontStyle: "italic" }}>
                "{t.text}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 14, borderTop: "1px solid var(--card-border)", paddingTop: 20 }}>
                {t.icon ? (
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: "rgba(245, 212, 66, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent-color)",
                    border: "1px solid rgba(245, 212, 66, 0.2)"
                  }}>
                    {React.createElement(t.icon, { size: 22, strokeWidth: 1.8 })}
                  </div>
                ) : (
                  <img src={t.avatar} alt={t.name} style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover", border: "2px solid var(--card-bg)" }} />
                )}
                <div>
                  <div style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>{t.name}</div>
                  <div style={{ color: "var(--accent-color)", fontSize: 13, fontWeight: 600 }}>{t.role}</div>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
