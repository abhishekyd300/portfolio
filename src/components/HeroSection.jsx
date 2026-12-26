import React, { useState, useEffect, useRef } from "react";
import { FaLinkedin, FaGithub, FaInstagram, FaEnvelope } from "react-icons/fa";
import { LuUser } from "react-icons/lu";

export function HeroSection() {
  const [typed, setTyped] = useState("");
  const roles = [
    "Full-Stack Developer",
    "MERN Stack Engineer",
    "AWS Cloud Practitioner",
    "Problem Solver"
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
      id="about"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "80px clamp(1rem, 5vw, 4rem) 0"
      }}
    >
      {/* Background blobs & grids */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            width: 700,
            height: 700,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
            top: "-15%",
            left: "-12%",
            animation: "blob1 12s ease-in-out infinite"
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, transparent 70%)",
            bottom: "-5%",
            right: "-8%",
            animation: "blob2 14s ease-in-out infinite"
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 320,
            height: 320,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(34, 211, 153, 0.08) 0%, transparent 70%)",
            top: "40%",
            left: "55%",
            animation: "blob3 10s ease-in-out infinite"
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255, 255, 255, 0.023) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.023) 1px, transparent 1px)",
            backgroundSize: "64px 64px"
          }}
        />
      </div>

      <div className="hero-container">
        {/* Left Column (Information) */}
        <div className="hero-left">
          <span
            style={{
              fontSize: "16px",
              color: "rgba(255, 255, 255, 0.6)",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "8px",
              display: "block"
            }}
          >
            Hi I am
          </span>
          <h1
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              margin: "0 0 8px",
              letterSpacing: "-0.02em",
              color: "#fff"
            }}
          >
            Abhishek Yadav
          </h1>

          {/* Dynamic typing role animation styled as the primary highlighted title */}
          <h2
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "clamp(2.5rem, 5.5vw, 4.2rem)",
              fontWeight: 800,
              color: "#fd6e0a",
              margin: "0 0 24px",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              minHeight: "clamp(3rem, 6vw, 4.5rem)"
            }}
          >
            {typed}
            <span style={{ animation: "blink 1s step-end infinite", color: "#fd6e0a" }}>|</span>
          </h2>

          {/* Social media outline buttons */}
          <div className="hero-social-row">
            <a
              href="https://linkedin.com/in/abhishek-yadav-6207ab364/"
              target="_blank"
              rel="noreferrer"
              className="hero-social-link"
              title="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="https://github.com/abhishekyd300"
              target="_blank"
              rel="noreferrer"
              className="hero-social-link"
              title="GitHub"
            >
              <FaGithub size={20} />
            </a>
            <a href="mailto:abhishekyd300@gmail.com" className="hero-social-link" title="Email">
              <FaEnvelope size={18} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hero-social-link"
              title="Instagram"
            >
              <FaInstagram size={20} />
            </a>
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
            >
              Download CV
            </a>
          </div>


        </div>

        {/* Right Column (Original Photo, No Box) */}
        <div className="hero-right">
          <div className="hero-image-wrapper">
            <img
              src="/profile-abhishek.png"
              alt="Abhishek Yadav"
              className="hero-portrait-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
            <div
              style={{
                display: "none",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                zIndex: 3,
                position: "relative"
              }}
            >
              <LuUser size={64} strokeWidth={1.5} color="rgba(255, 255, 255, 0.7)" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
