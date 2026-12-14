import React from "react";
import { FadeIn } from "./FadeIn";
import { SectionHead } from "./SectionHead";
import { SiGmail } from "react-icons/si";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export function ContactSection() {
  const handles = [
    { label: "abhishekyd300@gmail.com", href: "mailto:abhishekyd300@gmail.com", icon: <SiGmail size={20} color="#EA4335" /> },
    { label: "linkedin.com/in/abhishek-yadav-6207ab364", href: "https://linkedin.com/in/abhishek-yadav-6207ab364/", icon: <FaLinkedin size={20} color="#0A66C2" /> },
    { label: "github.com/abhishekyd300", href: "https://github.com/abhishekyd300", icon: <FaGithub size={20} color="#ffffff" /> }
  ];

  return (
    <section id="contact" style={{ padding: "100px clamp(1rem, 5vw, 4rem)", maxWidth: 1200, margin: "0 auto" }}>
      <FadeIn>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <SectionHead label="Let's Connect" title="Get In Touch" />
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: 16,
              lineHeight: 1.6,
              maxWidth: 600,
              margin: "-20px auto 0",
            }}
          >
            Actively looking for internship and full-time opportunities. Whether you have a role, a project, or just want to say hi — my inbox is always open.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 24
        }}>
          {handles.map((l, idx) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                borderRadius: 24,
                padding: "40px 32px",
                color: "var(--text-primary)",
                textDecoration: "none",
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
              <div style={{
                width: 60,
                height: 60,
                borderRadius: "18px",
                background: "rgba(245, 212, 66, 0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(245, 212, 66, 0.2)",
                fontSize: 28,
                transition: "all 0.3s ease"
              }}>
                {l.icon}
              </div>

              <div style={{ textAlign: "center" }}>
                <div style={{
                  color: "var(--accent-color)",
                  fontSize: 12,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 8
                }}>
                  {l.href.startsWith("mailto:") ? "Email Me" : l.href.includes("linkedin") ? "LinkedIn" : "GitHub"}
                </div>
                <div style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#fff",
                  wordBreak: "break-all"
                }}>
                  {l.label}
                </div>
              </div>

              <div style={{
                marginTop: "auto",
                color: "var(--text-secondary)",
                fontSize: 13,
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                gap: 8
              }}>
                Connect now
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
