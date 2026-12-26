import React, { useState, useEffect } from "react";
import { projects } from "../data/projects";
import { FadeIn } from "./FadeIn";
import { LuArrowLeft } from "react-icons/lu";

export function ServiceContactPage({ service, onBack }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: service ? service.title : "",
    techStack: "",
    message: ""
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Service Inquiry: ${formData.service}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Service: ${formData.service}\n` +
      `Tech Stack: ${formData.techStack}\n\n` +
      `Message:\n${formData.message}`
    );
    window.location.href = `mailto:abhishekyd300@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--bg-color)",
      padding: "120px clamp(1rem, 5vw, 4rem) 60px",
      position: "relative",
      zIndex: 101,
      color: "#fff"
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: "var(--accent-color)",
            fontSize: 16,
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 40,
            padding: 0
          }}
        >
          <LuArrowLeft size={20} strokeWidth={2.5} />
          Back to Portfolio
        </button>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 350px",
          gap: 60,
        }}>
          {/* Main Content: Contact Form */}
          <FadeIn dir="left">
            <div>
              <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, marginBottom: 16 }}>
                Get Started with <span style={{ color: "var(--accent-color)" }}>{service?.title || "My Services"}</span>
              </h1>
              <p style={{ color: "var(--text-secondary)", fontSize: 18, lineHeight: 1.6, marginBottom: 40 }}>
                Fill out the form below to discuss your project requirements, preferred tech stack, and how we can work together to build something amazing.
              </p>

              <form onSubmit={handleSubmit} style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                borderRadius: 24,
                padding: "40px",
                display: "flex",
                flexDirection: "column",
                gap: 24
              }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <label style={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)" }}>Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      style={{
                        background: "rgba(255, 255, 255, 0.03)",
                        border: "1px solid var(--card-border)",
                        borderRadius: 12,
                        padding: "14px 20px",
                        color: "#fff",
                        outline: "none",
                        fontSize: 15
                      }}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <label style={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)" }}>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      style={{
                        background: "rgba(255, 255, 255, 0.03)",
                        border: "1px solid var(--card-border)",
                        borderRadius: 12,
                        padding: "14px 20px",
                        color: "#fff",
                        outline: "none",
                        fontSize: 15
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <label style={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)" }}>Service Needed</label>
                  <input
                    type="text"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    style={{
                      background: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid var(--card-border)",
                      borderRadius: 12,
                      padding: "14px 20px",
                      color: "#fff",
                      outline: "none",
                      fontSize: 15
                    }}
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <label style={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)" }}>Preferred Tech Stack</label>
                  <input
                    type="text"
                    name="techStack"
                    value={formData.techStack}
                    onChange={handleChange}
                    placeholder="e.g. React, Node.js, Firebase, React Native"
                    style={{
                      background: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid var(--card-border)",
                      borderRadius: 12,
                      padding: "14px 20px",
                      color: "#fff",
                      outline: "none",
                      fontSize: 15
                    }}
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <label style={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)" }}>Project Details</label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me more about your project goals..."
                    style={{
                      background: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid var(--card-border)",
                      borderRadius: 12,
                      padding: "14px 20px",
                      color: "#fff",
                      outline: "none",
                      fontSize: 15,
                      resize: "none"
                    }}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  style={{
                    background: "var(--accent-color)",
                    color: "var(--bg-color)",
                    border: "none",
                    padding: "16px 32px",
                    borderRadius: 12,
                    fontSize: 16,
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    marginTop: 8
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 20px rgba(245, 212, 66, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  Send Inquiry via Email
                </button>
              </form>
            </div>
          </FadeIn>

          {/* Sidebar: Projects */}
          <FadeIn dir="right">
            <aside style={{
              background: "var(--card-bg)",
              border: "1px solid var(--card-border)",
              borderRadius: 24,
              padding: "32px",
              height: "fit-content",
              position: "sticky",
              top: 120
            }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24, color: "#fff" }}>Featured Projects</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {projects.map((p) => (
                  <a
                    key={p.title}
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "12px",
                      borderRadius: "16px",
                      background: "rgba(255, 255, 255, 0.02)",
                      border: "1px solid var(--card-border)",
                      textDecoration: "none",
                      transition: "all 0.3s ease"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--accent-color)";
                      e.currentTarget.style.background = "rgba(245, 212, 66, 0.05)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--card-border)";
                      e.currentTarget.style.background = "rgba(255, 255, 255, 0.02)";
                    }}
                  >
                    <div style={{
                      width: 48,
                      height: 48,
                      borderRadius: "12px",
                      background: `${p.color}15`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: p.color,
                      flexShrink: 0
                    }}>
                      {p.image ? (
                        <img
                          src={p.image}
                          alt={`${p.title} logo`}
                          style={{
                            width: 36,
                            height: 36,
                            objectFit: "contain",
                          }}
                        />
                      ) : (
                        React.createElement(p.icon, { size: 24, strokeWidth: 1.8 })
                      )}
                    </div>
                    <div style={{ overflow: "hidden" }}>
                      <div style={{ color: "#fff", fontSize: 15, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</div>
                      <div style={{ color: "var(--text-secondary)", fontSize: 12 }}>{p.tags[0]} • {p.tags[1]}</div>
                    </div>
                  </a>
                ))}
              </div>

              <div style={{
                marginTop: 32,
                padding: "24px",
                background: "rgba(245, 212, 66, 0.05)",
                border: "1px dashed var(--accent-color)",
                borderRadius: "16px",
                textAlign: "center"
              }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "var(--accent-color)", marginBottom: 8 }}>Available for Hire</div>
                <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>Open for freelancing and internships.</div>
              </div>
            </aside>
          </FadeIn>
        </div>
      </div>

      {/* Mobile responsive overrides (inline styles don't support media queries easily, so we rely on grid-template-columns: repeat(auto-fit, ...)) */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 992px) {
          div[style*="grid-template-columns: 1fr 350px"] {
            grid-template-columns: 1fr !important;
          }
          aside[style*="position: sticky"] {
            position: relative !important;
            top: 0 !important;
          }
        }
      `}} />
    </div>
  );
}
