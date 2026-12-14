import React, { useState } from "react";
import { FadeIn } from "./FadeIn";
import { SectionHead } from "./SectionHead";

export function ExperienceSection() {
  const [selectedPdf, setSelectedPdf] = useState(null);

  const experiences = [
    {
      company: "Savitri PG House",
      role: "Full Stack Developer",
      type: "Freelancing",
      location: "Remote",
      color: "var(--accent-color)",
      icon: "🏠",
      pdfUrl: null,
      highlights: [
        "Developing a specialized Rent Management CRM for an Indian PG owner as a lead freelancer.",
        "Architecting a monorepo with Next.js 14 App Router, Express, and Firebase for high performance.",
        "Implementing custom authentication claims and Firestore-based data management for secure, real-time operations.",
        "Managing the end-to-end deployment and scaling on custom domain (savitripghouse.tech)."
      ],
      certified: false
    },
    {
      company: "Synent Technologies",
      role: "Web Development & Designing Intern",
      type: "Fellowship Program",
      date: "June 2026 - August 2026",
      location: "Remote / Hybrid",
      candidateId: "SYN/J2/IP1172",
      offerLetterDate: "05 June 2026",
      color: "var(--accent-color)",
      icon: "🏢",
      pdfUrl: "/Abhishek Yadav_Offer_Letter.pdf",
      highlights: [
        "Selected for the Web Development and Designing fellowship program at Synent Technologies.",
        "Hands-on exposure to real-world software tasks, enhancing core engineering and UI/UX design concepts.",
        "Participating in end-to-end web application development and collaborating on production workflow tasks."
      ],
      certified: true
    }
  ];

  return (
    <section id="experience" style={{ padding: "100px clamp(1rem, 5vw, 4rem)", maxWidth: 1200, margin: "0 auto" }}>
      <FadeIn>
        <SectionHead label="Career Journey" title="Work Experience" />
      </FadeIn>

      <div style={{ display: "flex", flexDirection: "column", gap: 32, marginTop: 40 }}>
        {experiences.map((exp, idx) => (
          <FadeIn key={idx} delay={idx * 0.15}>
            <div
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                borderRadius: 24,
                padding: "40px clamp(24px, 5vw, 48px)",
                position: "relative",
                overflow: "hidden",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent-color)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--card-border)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Left Accent Border */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: 6,
                  height: "100%",
                  background: "var(--accent-color)"
                }}
              />

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 24,
                  marginBottom: 32
                }}
              >
                <div style={{ flex: 1, minWidth: 300 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
                    <div style={{
                      width: 50,
                      height: 50,
                      background: "rgba(245, 212, 66, 0.1)",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 24,
                      border: "1px solid rgba(245, 212, 66, 0.2)"
                    }}>
                      {exp.icon}
                    </div>
                    <div>
                      <h3
                        style={{
                          fontSize: 24,
                          fontWeight: 700,
                          color: "#fff",
                          margin: 0
                        }}
                      >
                        {exp.role}
                      </h3>
                      <h4 style={{ fontSize: 16, color: "var(--accent-color)", fontWeight: 600, margin: "4px 0 0" }}>
                        {exp.company} <span style={{ color: "var(--text-secondary)", fontWeight: 400 }}>• {exp.type}</span>
                      </h4>
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  {exp.date && (
                    <span
                      style={{
                        display: "inline-block",
                        padding: "8px 18px",
                        borderRadius: 30,
                        background: "rgba(245, 212, 66, 0.05)",
                        border: "1px solid rgba(245, 212, 66, 0.2)",
                        color: "var(--accent-color)",
                        fontSize: 14,
                        fontWeight: 700
                      }}
                    >
                      {exp.date}
                    </span>
                  )}
                  {exp.candidateId && (
                    <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 10, fontWeight: 500 }}>
                      ID: {exp.candidateId}
                    </div>
                  )}
                </div>
              </div>

              {/* Highlights */}
              <div style={{ marginBottom: 32 }}>
                {exp.highlights.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: 12,
                      color: "var(--text-secondary)",
                      fontSize: 16,
                      lineHeight: 1.7,
                      marginBottom: 16,
                      alignItems: "flex-start"
                    }}
                  >
                    <div style={{
                      marginTop: 8,
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "var(--accent-color)",
                      flexShrink: 0,
                      boxShadow: "0 0 10px var(--accent-color)"
                    }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Action */}
              {exp.certified && (
                <div style={{
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                  alignItems: "center",
                  paddingTop: 32,
                  borderTop: "1px solid var(--card-border)"
                }}>
                  <button
                    onClick={() => setSelectedPdf({ title: `${exp.company} Offer Letter`, url: exp.pdfUrl })}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      background: "var(--accent-color)",
                      border: "none",
                      color: "var(--bg-color)",
                      padding: "14px 28px",
                      borderRadius: "12px",
                      fontSize: 15,
                      fontWeight: 700,
                      cursor: "pointer",
                      transition: "all 0.3s ease"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.02)";
                      e.currentTarget.style.boxShadow = "0 10px 20px rgba(245, 212, 66, 0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "none";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                    View Offer Letter
                  </button>
                  <span style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 500 }}>
                    Verified Document • Issued {exp.offerLetterDate}
                  </span>
                </div>
              )}
            </div>
          </FadeIn>
        ))}
      </div>

      {/* PDF Dialog Modal */}
      {selectedPdf && (
        <div
          onClick={() => setSelectedPdf(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(0, 47, 45, 0.9)",
            backdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              maxWidth: 1000,
              width: "100%",
              height: "85vh",
              background: "var(--card-bg)",
              border: "1px solid var(--accent-color)",
              borderRadius: 24,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 30px 60px rgba(0,0,0,0.6)"
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                padding: "20px 32px",
                background: "rgba(255, 255, 255, 0.03)",
                borderBottom: "1px solid var(--card-border)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <h4 style={{ margin: 0, color: "#fff", fontSize: 18, fontWeight: 700 }}>
                {selectedPdf.title}
              </h4>
              <button
                onClick={() => setSelectedPdf(null)}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "none",
                  color: "#fff",
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  fontSize: 18
                }}
              >
                ✕
              </button>
            </div>

            {/* Embedded PDF Viewer */}
            <iframe
              src={selectedPdf.url}
              title={selectedPdf.title}
              style={{
                width: "100%",
                height: "100%",
                border: "none",
                background: "#ffffff"
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
