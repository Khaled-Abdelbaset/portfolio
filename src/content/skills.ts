import type { Portfolio } from "./schemas";

export const skillCategories = [
  {
    id: "languages",
    icon: "code",
    title: "Languages",
    skills: ["Node.js", "Nest.js", "TypeScript", "Python (FastAPI)", "HTML5", "CSS3/SCSS"],
  },
  {
    id: "frontend",
    icon: "palette",
    title: "Frontend",
    skills: ["React.js", "Next.js", "Vue.js", "Nuxt.js", "Angular"],
  },
  {
    id: "ui-libraries",
    icon: "wrench",
    title: "UI Libraries",
    skills: [
      "Tailwind CSS",
      "Bootstrap",
      "NuxtUI",
      "shadcn",
      "PrimeVue",
      "Element Plus",
      "Vuetify",
    ],
  },
  {
    id: "tools",
    icon: "server",
    title: "Tools & DevOps",
    skills: ["Vite", "Webpack", "Git/GitLab", "CI/CD", "Nginx", "Apache", "PM2"],
  },
  {
    id: "ai-data",
    icon: "server",
    title: "AI & Data UI",
    skills: ["SSE / Vercel AI SDK", "TanStack Query", "AG Grid", "ECharts", "WebSockets", "Zod"],
  },
] satisfies Portfolio["skillCategories"];

export const stateManagement = [
  "Pinia",
  "TanStack Query",
  "Zustand",
  "Redux",
  "RxJS",
] satisfies Portfolio["stateManagement"];
