import React, { useState, useEffect } from "react";
import { LuChevronRight } from "react-icons/lu";

export function Navbar({ active, setActive }) {
  const links = ["About", "Services", "Projects", "Skills", "Achievements", "Contact"];
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on screen resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = (linkName) => {
    setActive(linkName);
    setIsOpen(false);
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled || isOpen ? "rgba(0, 47, 45, 0.95)" : "transparent",
          backdropFilter: scrolled || isOpen ? "blur(18px)" : "none",
          borderBottom: scrolled || isOpen ? "1px solid rgba(245, 212, 66, 0.1)" : "none",
          transition: "all 0.3s ease",
          padding: "0 clamp(1rem, 5vw, 4rem)"
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            height: 80
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{
              fontSize: 24,
              fontWeight: 800,
              color: "var(--accent-color)",
              letterSpacing: "-1px"
            }}>
              AY<span style={{ color: "#fff" }}>.</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="nav-desktop-links" style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => setActive(l)}
                style={{
                  color: active === l ? "var(--accent-color)" : "rgba(255, 255, 255, 0.7)",
                  textDecoration: "none",
                  fontSize: 15,
                  fontWeight: 500,
                  padding: "8px 16px",
                  transition: "all 0.2s",
                  position: "relative"
                }}
              >
                {l}
                {active === l && (
                  <span style={{
                    position: "absolute",
                    bottom: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "var(--accent-color)"
                  }} />
                )}
              </a>
            ))}
          </div>

          {/* Hire Me Button (Desktop) */}
          <div className="nav-desktop-links" style={{ display: "flex" }}>
            <a
              href="mailto:abhishekyd300@gmail.com"
              style={{
                background: "var(--accent-color)",
                color: "var(--bg-color)",
                padding: "10px 24px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 700,
                textDecoration: "none",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(245, 212, 66, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="nav-hamburger-btn"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            <span className={`nav-bar-line ${isOpen ? "open" : ""}`} />
            <span className={`nav-bar-line ${isOpen ? "open" : ""}`} />
            <span className={`nav-bar-line ${isOpen ? "open" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div className={`nav-mobile-menu ${isOpen ? "open" : ""}`} style={{ background: "rgba(0, 47, 45, 0.98)" }}>
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className={`nav-mobile-link ${active === l ? "active" : ""}`}
            onClick={() => handleLinkClick(l)}
            style={active === l ? { color: "var(--accent-color)", background: "rgba(245, 212, 66, 0.1)" } : {}}
          >
            <span>{l}</span>
            <LuChevronRight size={16} style={{ opacity: 0.5 }} />
          </a>
        ))}

        <div className="nav-mobile-cta">
          <a
            href="mailto:abhishekyd300@gmail.com"
            className="nav-mobile-cta-btn"
            style={{ background: "var(--accent-color)", color: "var(--bg-color)" }}
            onClick={() => setIsOpen(false)}
          >
            Hire Me
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="nav-mobile-cta-btn nav-mobile-cta-secondary"
            onClick={() => setIsOpen(false)}
          >
            Download CV
          </a>
        </div>
      </div>

      {/* Backdrop for click-outside closing */}
      {isOpen && (
        <div
          className="nav-mobile-backdrop"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
