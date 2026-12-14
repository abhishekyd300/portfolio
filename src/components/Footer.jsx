import React from "react";
import { FadeIn } from "./FadeIn";
import { SectionHead } from "./SectionHead";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--bg-color)",
        position: "relative",
        zIndex: 10,
        borderTop: "1px solid var(--card-border)",
        padding: "60px clamp(1rem, 5vw, 4rem) 40px",
        color: "var(--text-secondary)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: 48,
            marginBottom: 60,
          }}
        >
          {/* Column 1: Logo & Brand */}
          <div>
            <span
              style={{
                fontSize: 28,
                fontWeight: 800,
                color: "var(--accent-color)",
                marginBottom: 20,
                display: "block",
              }}
            >
              AY<span style={{ color: "#fff" }}>.</span>
            </span>
            <p style={{ fontSize: 15, lineHeight: 1.7, maxWidth: 300 }}>
              Building scalable, high-performance web applications with modern technologies. Let's create something great together.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 style={{ color: "#fff", fontSize: 16, fontWeight: 700, marginBottom: 24 }}>Navigation</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {["About", "Services", "Projects", "Skills", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  style={{
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    fontSize: 15,
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "var(--accent-color)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-secondary)"; }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 style={{ color: "#fff", fontSize: 16, fontWeight: 700, marginBottom: 24 }}>Contact</h4>
            <p style={{ fontSize: 15, marginBottom: 12 }}>abhishekyd300@gmail.com</p>
            <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
              {["GitHub", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href={social === "GitHub" ? "https://github.com/abhishekyd300" : "https://linkedin.com/in/abhishek-yadav-6207ab364/"}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "var(--accent-color)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-secondary)"; }}
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            borderTop: "1px solid var(--card-border)",
            paddingTop: 30,
            textAlign: "center",
            fontSize: 14,
          }}
        >
          &copy; {currentYear} Abhishek Yadav. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
