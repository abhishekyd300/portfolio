import React from "react";
import { FadeIn } from "./FadeIn";
import { SectionHead } from "./SectionHead";

export function BlogSection() {
  const posts = [
    {
      id: 1,
      image: "/computer-network.png",
      title: "Mastering the MERN Stack: A Modern Roadmap",
      category: "Computer Network",
      author: "Abhishek Yadav",
      date: "May 12, 2024",
      time: "8 min read",
    },
    {
      id: 2,
      image: "/aws-practitioner.png",
      title: "Cloud Computing for Beginners: Why AWS?",
      category: "Cloud",
      author: "Abhishek Yadav",
      date: "April 28, 2024",
      time: "6 min read",
    },
    {
      id: 3,
      image: "/aifundamentals.png",
      title: "Future of AI in Web Development",
      category: "AI & Tech",
      author: "Abhishek Yadav",
      date: "April 15, 2024",
      time: "10 min read",
    },
  ];

  return (
    <section id="blog" style={{ padding: "100px clamp(1rem, 5vw, 4rem)", maxWidth: 1200, margin: "0 auto" }}>
      <FadeIn>
        <SectionHead label="Latest Insights" title="From The Blog" />
      </FadeIn>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32 }}>
        {posts.map((post, idx) => (
          <FadeIn key={post.id} delay={idx * 0.1}>
            <div
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                borderRadius: 24,
                overflow: "hidden",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                height: "100%",
                display: "flex",
                flexDirection: "column"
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
              <div
                style={{
                  height: 220,
                  overflow: "hidden",
                  position: "relative",
                  background: "rgba(0, 0, 0, 0.2)",
                  borderBottom: "1px solid var(--card-border)"
                }}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div style={{
                  position: "absolute",
                  top: 20,
                  left: 20,
                  background: "var(--accent-color)",
                  color: "var(--bg-color)",
                  padding: "4px 12px",
                  borderRadius: "6px",
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: "uppercase"
                }}>
                  {post.category}
                </div>
              </div>
              <div style={{ padding: "28px", flex: 1, display: "flex", flexDirection: "column" }}>
                <h3
                  style={{
                    color: "#fff",
                    fontSize: 20,
                    fontWeight: 700,
                    margin: "0 0 16px",
                    lineHeight: 1.4,
                  }}
                >
                  {post.title}
                </h3>

                <div style={{
                  marginTop: "auto",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  paddingTop: 24,
                  borderTop: "1px solid var(--card-border)"
                }}>
                  <div style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "var(--accent-color)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--bg-color)",
                    fontWeight: 800,
                    fontSize: 12
                  }}>
                    AY
                  </div>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{post.author}</span>
                    <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{post.date} • {post.time}</span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 48 }}>
        <button style={{
          width: 50,
          height: 50,
          borderRadius: "50%",
          border: "1px solid var(--card-border)",
          background: "var(--card-bg)",
          color: "#fff",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.2s"
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--accent-color)"}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--card-border)"}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </button>
        <button style={{
          width: 50,
          height: 50,
          borderRadius: "50%",
          border: "1px solid var(--card-border)",
          background: "var(--card-bg)",
          color: "#fff",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.2s"
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--accent-color)"}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--card-border)"}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </section>
  );
}
