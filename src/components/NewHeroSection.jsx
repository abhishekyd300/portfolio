import React, { useState, useEffect, useRef } from "react";
import { FadeIn } from "./FadeIn";
import { SiLeetcode } from "react-icons/si";
import { FaAws } from "react-icons/fa";

export function NewHeroSection() {
  const [typed, setTyped] = useState("");
  const roles = [
    "Full Stack Developer",
    "Software Engineer",
    "MERN Stack Specialist",
    "Cloud Practitioner",
  ];

  const ri = useRef(0);
  const ci = useRef(0);
  const del = useRef(false);

  useEffect(() => {
    const tick = () => {
      const cur = roles[ri.current];
      if (!del.current) {
        ci.current++;
        setTyped(cur.slice(0, ci.current));
        if (ci.current === cur.length) {
          del.current = true;
          setTimeout(tick, 1800);
          return;
        }
      } else {
        ci.current--;
        setTyped(cur.slice(0, ci.current));
        if (ci.current === 0) {
          del.current = false;
          ri.current = (ri.current + 1) % roles.length;
        }
      }
      setTimeout(tick, del.current ? 52 : 78);
    };

    const t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "120px clamp(1rem, 5vw, 4rem) 60px",
        background: "var(--bg-color)",
      }}
    >
      {/* Background decorative elements */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            width: "clamp(400px, 60vw, 800px)",
            aspectRatio: "1",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(245, 212, 66, 0.04) 0%, transparent 70%)",
            top: "-10%",
            right: "-10%",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "clamp(300px, 40vw, 600px)",
            aspectRatio: "1",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(245, 212, 66, 0.03) 0%, transparent 70%)",
            bottom: "10%",
            left: "-5%",
          }}
        />
      </div>

      <div className="hero-container">
        {/* Left Column */}
        <div className="hero-left">
          <FadeIn>
            <div style={{ marginBottom: 24 }}>
              <span
                style={{
                  fontSize: "14px",
                  color: "var(--accent-color)",
                  fontWeight: 800,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  background: "rgba(245, 212, 66, 0.08)",
                  padding: "8px 20px",
                  borderRadius: "30px",
                  border: "1px solid rgba(245, 212, 66, 0.2)",
                }}
              >
                Hi, I'm Abhishek Yadav
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                margin: "0 0 24px",
                letterSpacing: "-0.03em",
                color: "#fff",
              }}
            >
              Building <span style={{ color: "var(--accent-color)" }}>Scalable</span> <br />
              <span style={{ position: "relative", minHeight: "1.1em", display: "inline-block" }}>
                {typed}
                <span style={{
                  display: "inline-block",
                  width: 3,
                  height: "0.8em",
                  background: "var(--accent-color)",
                  marginLeft: 4,
                  verticalAlign: "middle",
                  animation: "blink 1s step-end infinite"
                }} />
              </span>
            </h1>

            <p style={{
              fontSize: "clamp(16px, 2vw, 18px)",
              color: "var(--text-secondary)",
              maxWidth: "600px",
              lineHeight: 1.7,
              marginBottom: "40px"
            }}>
              Computer Science undergraduate specializing in building high-performance web applications with the MERN stack and AWS Cloud.
            </p>

            {/* Achievement cards */}
            <div
              style={{
                display: "flex",
                gap: "20px",
                marginBottom: "48px",
                flexWrap: "wrap",
              }}
            >
              {[
                { value: "300+", label: "LeetCode Solved", icon: SiLeetcode, color: "#FFA116" },
                { value: "AWS", label: "Certified Cloud", icon: FaAws, color: "#FF9900" },
              ].map((stat) => {
                const StatIcon = stat.icon;
                return (
                <div
                  key={stat.label}
                  style={{
                    background: "var(--card-bg)",
                    border: "1px solid var(--card-border)",
                    borderRadius: 20,
                    padding: "16px 24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    transition: "all 0.3s ease"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", color: stat.color }}>
                    <StatIcon size={30} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: "var(--accent-color)",
                        lineHeight: 1,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: 12, marginTop: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      {stat.label}
                    </div>
                  </div>
                </div>
                );
              })}
            </div>

            {/* Call to action buttons */}
            <div className="hero-btn-row">
              <a href="mailto:abhishekyd300@gmail.com" className="hero-btn-primary">
                Hire Me
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="hero-btn-secondary"
                style={{
                  borderColor: "var(--card-border)",
                  background: "rgba(255,255,255,0.03)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent-color)";
                  e.currentTarget.style.background = "rgba(245, 212, 66, 0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--card-border)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                }}
              >
                Download CV
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Right Column */}
        <div className="hero-right">
          <FadeIn dir="right">
            <div className="hero-image-wrapper" style={{ position: "relative" }}>
              {/* Decorative background shapes */}
              <div style={{
                position: "absolute",
                top: "10%",
                right: "-10%",
                width: "100%",
                height: "100%",
                border: "2px solid var(--accent-color)",
                borderRadius: "40px",
                transform: "rotate(6deg)",
                zIndex: 0,
                opacity: 0.2
              }} />

              <div style={{
                position: "absolute",
                bottom: "5%",
                left: "-10%",
                width: "100%",
                height: "100%",
                background: "rgba(245, 212, 66, 0.05)",
                borderRadius: "40px",
                transform: "rotate(-3deg)",
                zIndex: 0
              }} />

              <img
                src="/profile-abhishek.png"
                alt="Abhishek Yadav"
                className="hero-portrait-img"
                style={{
                  position: "relative",
                  zIndex: 2,
                  borderRadius: "32px",
                  objectFit: "cover",
                  background: "var(--card-bg)",
                  border: "1px solid var(--card-border)"
                }}
              />

              {/* Floating tech badge */}
              <div style={{
                position: "absolute",
                bottom: 40,
                right: -20,
                background: "var(--card-bg)",
                border: "1px solid var(--accent-color)",
                borderRadius: "16px",
                padding: "12px 20px",
                zIndex: 3,
                boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                gap: 12
              }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 10px #4ade80" }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>Available for Work</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
