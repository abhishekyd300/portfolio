import { LuSprout, LuBot, LuZap, LuPackage, LuHouse, LuSmartphone } from "react-icons/lu";

/**
 * Projects data for the Featured Projects section.
 */
export const projects = [
  {
    title: "Krishi Setu",
    subtitle: "Farmer-to-Consumer Marketplace",
    tags: ["MERN", "JWT", "MongoDB", "REST API"],
    color: "#22c55e",
    icon: LuSprout,
    liveUrl: "https://krishi-setu-wine.vercel.app/", // replace with live URL
    githubUrl: "https://github.com/abhishekyd300",
    bullets: [
      "Full-stack F2C marketplace eliminating middlemen",
      "RESTful APIs for auth, crop mgmt & order processing",
      "JWT-based auth with role-based access control",
      "Responsive dashboards for farmers & buyers",
    ],
  },
  {
    title: "Smart CV",
    subtitle: "AI Resume Builder",
    tags: ["MERN", "GEMINI API", "AI/LLM", "PDF Export"],
    color: "#6366f1",
    icon: LuBot,
    liveUrl: "https://smartaicv.vercel.app/", // replace with live URL
    githubUrl: "https://github.com/abhishekyd300",
    bullets: [
      "AI-powered resume builder using GEMINI API",
      "Dynamic content generation via AI prompts",
      "PDF export/download for generated resumes",
      "Template selection with live preview",
    ],
  },
  {
    title: "ContestHub",
    subtitle: "Coding Contest & Assessment Platform",
    tags: ["React", "Node.js", "Monaco Editor", "AI Generation"],
    color: "#f59e0b",
    icon: LuZap,
    liveUrl: "https://contest-hub-mu.vercel.app/", // update live URL if available
    githubUrl: "https://github.com/abhishekyd300/ContestHub",
    bullets: [
      "Multi-language code editor supporting 15+ languages",
      "Timed contests with real-time test execution",
      "Live leaderboards and instant scoring system",
      "Admin tools with AI-powered question generation",
    ],
  },
  {
    title: "MiniCRM",
    subtitle: "Role-Based Inventory & Challan Management System",
    tags: ["TypeScript", "React", "Express", "Prisma", "PostgreSQL"],
    color: "#06b6d4",
    icon: LuPackage,
    liveUrl: "https://minicrmportal.vercel.app",
    githubUrl: "https://github.com/abhishekyd300/MiniERP_CRM_portal",
    bullets: [
      "Layered Express + TypeScript API with JWT auth & role middleware (Admin, Sales, Warehouse, Accounts)",
      "Unified adjustStock() service logging StockMovement audit records for all manual & challan mutations",
      "PostgreSQL via Supabase & Prisma with ChallanItem snapshotting (SKU, price) for historical integrity",
      "Role-aware React SPA with permission-gated navigation and shared modular table/form components",
    ],
  },
  {
    title: "Savitri PG House CRM",
    subtitle: "Rent Management CRM for Indian PG",
    tags: ["Next.js 14", "TypeScript", "Node.js", "Firebase", "Freelancing"],
    color: "#f97316",
    icon: LuHouse,
    liveUrl: "https://savitripghouse.tech",
    githubUrl: "https://github.com/abhishekyd300",
    bullets: [
      "Rent management CRM for an Indian PG owner with real-time tracking",
      "Monorepo architecture with Next.js 14 App Router and Express backend",
      "Firebase Firestore for database and Auth with custom claims for RBAC",
      "Shared packages for types and Zod schemas ensuring type safety across stack",
    ],
  },
  {
    title: "Learnify",
    subtitle: "Verified Home Tuition Mobile App",
    tags: ["React Native", "Expo", "Firebase", "Razorpay", "Upstash Redis", "Rate Limiting"],
    color: "#7c3aed",
    icon: LuSmartphone,
    image: "/learnify-logo.png",
    liveUrl: "https://learnifyhometution.vercel.app",
    githubUrl: "https://github.com/abhishekyd300", // replace with repo URL if available
    bullets: [
      "Cross-platform mobile app built with React Native (Expo) and Firebase connecting parents, students, and verified home tutors",
      "Demo class booking, safe check-ins, attendance tracking, in-app chat, and transparent fee records",
      "Integrated Razorpay payment gateway for secure tuition fee transactions",
      "Upstash Redis-backed rate limiting to protect APIs and ensure reliable performance",
    ],
  },
];
