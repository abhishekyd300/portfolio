import { FaAws } from "react-icons/fa";
import { LuCloudCog, LuBrain, LuGlobe, LuChartBar, LuCodeXml } from "react-icons/lu";

/**
 * Certifications data for the Achievements section.
 * Set `badge` to a URL string to display an image, or null for icon fallback.
 */
export const certifications = [
  {
    id: 1,
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    tag: "AWS",
    badge: "/aws-practitioner.png",
    fallback: FaAws,
    color: "#FF9900",
    glow: "rgba(255,153,0,0.25)",
    link: "/aws-practitioner.png"
  },
  {
    id: 2,
    name: "AWS Cloud Foundation",
    issuer: "Amazon Web Services",
    tag: "AWS",
    badge: "/aws-cloud-foundation.png",
    fallback: LuCloudCog,
    color: "#FF9900",
    glow: "rgba(255,153,0,0.25)",
    link: "/aws-cloud-foundation.png"
  },
  {
    id: 3,
    name: "AI Intelligence Fundamentals",
    issuer: "AI Certification Body",
    tag: "AI",
    badge: "/aifundamentals.png",
    fallback: LuBrain,
    color: "#60a5fa",
    glow: "rgba(96,165,250,0.25)",
    link: "/aifundamentals.png"
  },
  {
    id: 4,
    name: "Computer Networking",
    issuer: "NPTEL",
    tag: "NPTEL",
    badge: "/computer-network.png",
    fallback: LuGlobe,
    color: "#a78bfa",
    glow: "rgba(167,139,250,0.25)",
    link: "/computer-network.png"
  },
  {
    id: 5,
    name: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    tag: "Data Analytics",
    badge: "/DataAnalyticsEssentials.png",
    fallback: LuChartBar,
    color: "#34d399",
    glow: "rgba(52,211,153,0.25)",
    link: "/DataAnalyticsEssentials.png"
  },
  {
    id: 6,
    name: "Design and Analysis of Algorithm",
    issuer: "CodeTantra",
    tag: "Algorithms",
    badge: "/CodeTantra.png",
    fallback: LuCodeXml,
    color: "#fbbf24",
    glow: "rgba(251,191,36,0.25)",
    link: "/CodeTantra.png"
  }
];
