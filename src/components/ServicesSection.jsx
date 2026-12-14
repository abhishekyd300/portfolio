import React from "react";
import { FadeIn } from "./FadeIn";
import { SectionHead } from "./SectionHead";

export function ServicesSection({ onServiceSelect }) {
  const services = [
    {
      id: 1,
      title: "Full Stack Development",
      desc: "End-to-end web applications using MERN stack (MongoDB, Express, React, Node.js) with scalable architecture.",
      icon: "💻",
    },
    {
      id: 2,
      title: "Frontend Development",
      desc: "Modern, responsive, and high-performance user interfaces using React, Vite, and advanced CSS techniques.",
      icon: "🎨",
    },
    {
      id: 3,
      title: "Backend Development",
      desc: "Robust RESTful APIs, database design, authentication systems, and cloud integration with AWS.",
      icon: "⚙️",
    },
    {
      id: 5,
      title: "Mobile App Development",
      desc: "Cross-platform mobile applications using React Native, Expo, and Firebase for seamless user experiences.",
      icon: "📱",
    },
    {
      id: 4,
      title: "Problem Solving & DSA",
      desc: "Expertise in Data Structures and Algorithms with over 300+ problems solved on LeetCode.",
      icon: "⚡",
    },
  ];

  return (
    <section id="services" style={{ padding: "100px clamp(1rem, 5vw, 4rem)", maxWidth: 1200, margin: "0 auto" }}>
      <FadeIn>
        <SectionHead label="Services I Offer" title="What I Can Do For You" />
      </FadeIn>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 32,
        }}
      >
        {services.map((s) => (
          <FadeIn key={s.id} delay={s.id * 0.1}>
            <div
              onClick={() => onServiceSelect && onServiceSelect(s)}
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                borderRadius: 24,
                padding: "40px 32px",
                height: "100%",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                cursor: "pointer"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent-color)";
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--card-border)";
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Icon */}
              <div style={{
                fontSize: 40,
                marginBottom: 24,
                width: 80,
                height: 80,
                background: "rgba(245, 212, 66, 0.05)",
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(245, 212, 66, 0.1)"
              }}>
                {s.icon}
              </div>

              <h3 style={{
                color: "#fff",
                fontSize: 22,
                fontWeight: 700,
                marginBottom: 16,
              }}>
                {s.title}
              </h3>

              <p style={{
                color: "var(--text-secondary)",
                fontSize: 15,
                lineHeight: 1.7,
                marginBottom: 24,
                flex: 1
              }}>
                {s.desc}
              </p>

              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: "var(--accent-color)",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                transition: "gap 0.3s ease"
              }}
              onMouseEnter={(e) => { e.currentTarget.style.gap = '12px'; }}
              onMouseLeave={(e) => { e.currentTarget.style.gap = '8px'; }}
              >
                Learn More
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
