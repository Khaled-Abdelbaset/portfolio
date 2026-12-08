import type { Portfolio } from "./schemas";
import { email, location, phone } from "./contact-details";

export const siteMeta = {
  name: "Khaled Abdelbaset",
  fullName: "Khaled Abdelbaset Soliman",
  title: "Software Engineer",
  tagline:
    "Software engineer focused on frontend—with backend fundamentals to own features from UI through APIs",
  summary:
    "Software Engineer with 3+ years building web products, focused on frontend with a practical backend background (REST APIs, auth flows, integration, and deployment). I ship customer-facing software in BI, fintech, and operations—partnering with teams from data contracts to polished, real-time interfaces.",
  skillsSubtitle:
    "Strong UI engineering and TypeScript; comfortable collaborating on APIs, server integration, and delivery when the product needs full-stack ownership.",
  location,
  availability: "Available for opportunities",
  whatsappMessage: "Hello! I came across your portfolio and would love to connect with you.",
  logoMonogram: "KA",
  cvDownloadUrl: "https://drive.google.com/file/d/1--o3wF_pm7-4udIBfiD5SH-4YSoViTHj/view",
  liveUrl: "https://portfolio-tau-bay-23.vercel.app",
  repoUrl: "https://github.com/Khaled-Abdelbaset/portfolio",
  email,
  phone,
  ogImageUrl: "/og-image.png",
} satisfies Portfolio["siteMeta"];

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] satisfies Portfolio["navItems"];

export const roles = [
  "Software Engineer",
  "Frontend-Focused",
  "Modular Web Products",
  "APIs & Integration",
  "BI · Real-Time UI",
] satisfies Portfolio["roles"];
