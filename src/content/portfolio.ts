import { portfolioSchema, type Portfolio } from "./schemas";

const email = "khaledabdelbaset98@gmail.com";
const phone = "+20 155 466 0341";
const location = "Egypt";
const mailtoHref = `mailto:${email}`;
const telHref = `tel:${phone.replace(/[^0-9+]/g, "")}`;

const rawPortfolio = {
  siteMeta: {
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
    ogImageUrl: "/og-image.svg",
  },
  navItems: [
    { label: "Home", href: "#home" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
  roles: [
    "Software Engineer",
    "Frontend-Focused",
    "Modular Web Products",
    "APIs & Integration",
    "BI · Real-Time UI",
  ],
  skillCategories: [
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
  ],
  stateManagement: ["Pinia", "TanStack Query", "Zustand", "Redux", "RxJS"],
  experiences: [
    {
      id: "innovadigits",
      company: "innovaDigits",
      companyUrl: "https://www.linkedin.com/company/innovadigits/",
      role: "FullStack Developer",
      location: "Mansoura, Egypt",
      period: "01/2026 - Present",
      current: true,
      visible: true,
      highlights: [
        "Converted a monolithic BI frontend into a modular, feature-driven platform (14+ domains)—greenfield AI, NL-to-SQL, and export flows built on that foundation",
        "Worked as a product partner: scoped modules with stakeholders, defined acceptance and regression test cases, and shipped against business workflows—not ticket-only delivery",
        "Built an agentic AI chatbot with SSE that turns natural-language actions into configured, multi-chart BI dashboards saved in seconds",
        "Shipped a dual-build pipeline for zero-dependency offline HTML exports and axios middleware for session-safe API calls",
        "Integrated Socket.IO and STOMP with TanStack Query for live widget refresh; delivered NL-to-SQL, AutoML, and ERD tooling for business users",
        "Improved bundle size and load time by ~40% through Rollup manual chunks and targeted dead-code stripping",
      ],
      tech: [
        "Vue 3.5",
        "TypeScript",
        "Vite 7",
        "FastAPI",
        "Pinia",
        "TanStack Query",
        "Tailwind 4",
        "PrimeVue 4",
        "AG Grid",
        "ECharts",
        "AI SDK",
      ],
    },
    {
      id: "neop",
      company: "Neop",
      companyUrl: "https://www.linkedin.com/company/neopksa/",
      role: "Frontend Developer",
      location: "Mansoura, Egypt",
      period: "04/2025 – 01/2026",
      current: false,
      visible: true,
      highlights: [
        "Developed large-scale production apps with multi-language and RTL/LTR support, accessibility, and consistent UX",
        "Delivered dynamic form builders, financial dashboards, auth flows, and e-commerce/booking experiences",
        "Refactored legacy code into reusable components, composables, and design-system patterns",
        "Owned multi-environment deployments with modern build tooling, PM2, Nginx, and CI/CD pipelines",
      ],
      tech: [
        "Vue 3",
        "Nuxt 4",
        "Pinia",
        "PrimeVue",
        "Nuxt UI",
        "Tailwind CSS",
        "i18n",
        "PM2",
        "Nginx",
      ],
    },
    {
      id: "rzain",
      company: "Rzain",
      companyUrl: "https://www.linkedin.com/company/rzain/",
      role: "Frontend Developer (Part-time)",
      location: "Istanbul, Turkey",
      period: "02/2025 – 06/2025",
      current: false,
      visible: false,
      highlights: [
        "Developed an ERP system for accounting and construction management",
        "Implemented complex data visualization dashboards for financial tracking",
        "Built responsive UI components against a shared design system for consistent UX",
        "Integrated backend APIs to handle large datasets and real-time updates",
      ],
      tech: ["Vue.js", "PrimeVue", "Element Plus", "Pinia", "Chart.js"],
    },
    {
      id: "spider-tech",
      company: "Spider Tech",
      companyUrl: "https://www.linkedin.com/company/spiderte8/",
      role: "Frontend Developer",
      location: "Mansoura, Egypt",
      period: "09/2024 – 03/2025",
      current: false,
      visible: true,
      highlights: [
        "Built responsive SPAs with API integrations across client modules",
        "Improved UI/UX through layout optimization, reusable components, and performance work",
        "Collaborated with backend teams on data flows and shipped multiple production-ready client apps",
      ],
      tech: ["Vue.js", "Nuxt.js", "Pinia", "Vuetify", "Tailwind"],
    },
    {
      id: "napeeh",
      company: "Napeeh",
      companyUrl: null,
      role: "Frontend Developer (Remote)",
      location: "Jeddah, Saudi Arabia",
      period: "03/2024 - 09/2025",
      current: false,
      visible: true,
      highlights: [
        "Led migration from monolithic architecture to SPA improving performance and scalability",
        "Implemented component-based architecture for maintainable and reusable code",
        "Developed exam management features with role-based access for students and administrators",
      ],
      tech: ["Nuxt 4", "Nuxt UI", "Tailwind CSS", "Pinia", "RESTful APIs"],
    },
  ],
  projects: [
    {
      id: "zakaadash",
      title: "ZakaaDash — Enterprise BI Platform",
      description:
        "Enterprise BI product reborn from a monolithic codebase into a modular platform—new AI and analytics surfaces built from scratch with business workflows and test coverage in mind.",
      highlights: [
        "Monolith → modular: led feature-driven split into 14+ domain modules with shared auth, query layers, and UI patterns",
        "Greenfield product work: agentic AI chatbot (SSE), NL-to-SQL studio, AutoML, and offline HTML exports—not bolt-ons on legacy UI",
        "Product-minded delivery: aligned module scope with stakeholder journeys; regression and acceptance scenarios per release",
        "Real-time widgets: Socket.IO + STOMP events drive TanStack Query cache updates across dashboards",
        "Deep interactivity: AG Grid + ECharts and client-side ERD tooling for analysts and data teams",
        "Dual-build pipeline ships zero-dependency offline HTML exports that stay fully interactive",
      ],
      tech: [
        "Vue 3.5",
        "TypeScript",
        "Vite 7",
        "Pinia",
        "TanStack Query",
        "PrimeVue 4",
        "Tailwind 4",
        "AG Grid",
        "ECharts",
        "AI SDK",
      ],
      featured: true,
      liveUrl: null,
      githubUrl: null,
      proofNote:
        "Proprietary innovaDigits product - no public live URL. Demo, walkthrough, scope, and stack can be discussed on request.",
      caseStudy: {
        slug: "zakaadash",
        problem:
          "The legacy monolith blocked fast iteration: analysts waited on engineering for dashboards, data teams could not ship governed ETL and compliance flows safely, and new AI capabilities had no clear home in the old UI.",
        role: "Frontend owner on the core platform—not only implementation: defined module boundaries with product, translated business rules into UX and acceptance criteria, and shipped net-new capabilities on the modular foundation.",
        approach: [
          "Converted the monolithic BI frontend into feature-driven modules (14+ domains) with shared TanStack Query layers, routing, and a consistent design-system layer",
          "Built greenfield surfaces from scratch—agentic AI over SSE, NL-to-SQL, AutoML studio, dual-build offline exports—instead of patching the legacy shell",
          "Partnered with QA and stakeholders on test cases and release checklists per module (dashboards, ETL, AML, chatbot) before production cutover",
          "Wired Socket.IO and STOMP to query cache invalidation for live warehouse-driven widgets",
          "Delivered client-side ERD layout and AG Grid / ECharts-heavy flows mapped to real analyst and compliance workflows",
        ],
        impact: [
          "~40% improvement in bundle size and load time via targeted chunking and dead-code removal after the modular split",
          "One composable product platform replacing siloed monolith behavior—teams ship domain modules without re-breaking neighbors",
          "Seconds from prompt to saved dashboard for analysts; business-facing features shipped with documented acceptance paths, not ad hoc demos",
        ],
        constraints:
          "Production URLs and hosted demos are not public. I can walk through flows, architecture, and impact on request.",
        architectureNotes:
          "Deliberate monolith-to-modular boundary: domain routes and lazy chunks per capability, shared auth and API middleware, and contract-stable query layers so product modules evolve independently. Implementation stack is listed on the project card.",
      },
    },
    {
      id: "zulfi-portal",
      title: "Al-Zulfi FC — Sports Analytics Portal",
      description:
        "Club analytics portal on the ZakaaDash stack—match intelligence, interactive pitch visuals, and video for coaching staff.",
      highlights: [
        "Football cockpit: 10+ live report tabs (pressing, xG, passing, defensive actions) in one workflow",
        "AI insights on chart sections; AR/EN UI with RTL-safe ECharts mirroring and Arabic label matching",
        "Three.js replays + HLS clips anchored to pitch events—not slides, explorable moments",
        "TanStack Query–backed APIs; coach comparison panels persisted to the dashboard document",
        "Pitch analytics: heatmaps, pass networks, shot maps on StatsBomb coordinates",
        "Home hub: standings, fixtures, season results, and latest match analyses",
      ],
      tech: [
        "Vue 3.5",
        "TypeScript",
        "Vite 7",
        "TanStack Query",
        "PrimeVue 4",
        "ECharts",
        "Three.js",
        "HLS.js",
        "vue-i18n",
        "Zod",
      ],
      featured: true,
      liveUrl: null,
      githubUrl: null,
      proofNote:
        "Private club deployment - no public live URL. Demo ,walkthrough and discussion available on request.",
      caseStudy: {
        slug: "zulfi-portal",
        problem:
          "Coaching staff needed match intelligence, video, and tactical visuals in one bilingual workflow—not scattered PDFs or static reports.",
        role: "Frontend developer on the football module and portal shell—pitch analytics, video, 3D replays, and dashboard persistence.",
        approach: [
          "Built a tabbed match cockpit (10+ report types) on shared ZakaaDash patterns",
          "Implemented ECharts pitch builders with StatsBomb coordinates and RTL-safe mirroring",
          "Added Three.js event replays and HLS clips anchored to pitch events",
          "Integrated AI section insights and TanStack Query–backed report APIs",
          "Persisted coach comparison panel layouts to the dashboard document store",
        ],
        impact: [
          "Single workflow for pressing, xG, passing, and defensive analysis per match",
          "AR/EN product surface with Arabic-aware API label matching",
          "Explorable video and 3D moments tied to data—not slide decks",
        ],
        constraints:
          "Live links and hosted demos are not public. Work and product flows can be discussed on request.",
        architectureNotes:
          "Football module as an embeddable catalog of preprocessed reports—shared query caching, chart builders, video playback, and bilingual UI. Implementation stack is listed on the project card.",
      },
    },
    {
      id: "architecture-compass",
      title: "Architecture Compass — Enterprise Architecture Platform",
      description:
        "Enterprise architecture management product—portfolio, data, integrations, and governance in one leadership-grade workspace with maps, health metrics, and bilingual delivery.",
      highlights: [
        "70+ routed modules: applications, capabilities, data architecture, technologies, roadmaps, security, and admin",
        "EA dashboard—lifecycle and risk charts, capability coverage, governance queue, and architecture health signals",
        "Graph views for integration maps, hierarchy, and dependency analysis with interactive pan/zoom",
        "Data architecture studio—entities, diagrams, connections, audits, and structured workspace navigation",
        "Role-aware admin: users, financial permissions, lookups, branding, and technology compliance warnings",
        "Arabic/English UI with RTL-safe layout, configurable org branding, and import/export flows",
      ],
      tech: [
        "React 19",
        "TypeScript",
        "TanStack Router",
        "TanStack Start",
        "TanStack Query",
        "Tailwind CSS 4",
        "Vite",
        "Zod",
        "React Hook Form",
        "XYFlow",
        "Recharts",
        "shadcn/ui",
      ],
      featured: true,
      liveUrl: "https://enterprise-staging.nawahtech.com/login",
      githubUrl: null,
      proofNote:
        "Enterprise innovaDigits delivery. My contribution and product demo can be discussed on request.",
      caseStudy: {
        slug: "architecture-compass",
        problem:
          "The organization needed one place to document and govern enterprise architecture—application portfolios, data assets, integrations, and roadmaps—instead of scattered spreadsheets and static decks that leadership could not trust for decisions.",
        role: "Frontend engineer contributing to Architecture Compass—the product shell, file-based routing across EA domains, graph-heavy views, and bilingual enterprise UX integrated with the .NET backend.",
        approach: [
          "Structured 70+ routes around EA domains (portfolio, capabilities, data, technologies, governance, security, admin) with a consistent app shell and grouped navigation",
          "Built a leadership dashboard with health metrics, lifecycle and risk charts, capability coverage, and active governance queues",
          "Delivered integration and hierarchy maps with interactive graph layouts for dependencies and cross-system flows",
          "Implemented the data architecture workspace—entities, diagrams, connections, audits, and import flows with shared table/form patterns",
          "Added configurable branding, gov-style banner, notifications, and Arabic/English with RTL-safe layouts",
          "Standardized complex CRUD with schema-validated forms and cached server state across modules",
        ],
        impact: [
          "Architects, PMO, and leadership can scan architecture health and drill into records without switching tools",
          "Visual maps make integration risk and hierarchy legible—beyond table-only inventories",
          "Bilingual surface supports stakeholders in regional enterprise and public-sector contexts",
        ],
        constraints:
          "No public live link. Demo, scope, UI patterns, and outcomes can be discussed on request.",
        architectureNotes:
          "Full-stack EA product: file-based routing, shared query bootstrap, feature folders per domain (applications, data-architecture, technology, admin). Backend is .NET Clean Architecture with Aspire. Stack details are on the project card.",
      },
    },
    {
      id: "saaf",
      title: "SAAF - Fund Management Platform",
      description:
        "Fintech surface—50+ modules for funds, KYC, portfolios, and multi-currency operations in one cohesive product shell.",
      highlights: [
        "Order-to-holding portfolio flows with live market value and lifecycle tracking",
        "Dynamic KYC engine: conditional steps and compliance-driven approvals at scale",
        "Chart of Accounts, journals, and automated double-entry across entities",
        "50+ operational modules—onboarding, banking, fund admin—shared UI patterns and composables",
      ],
      tech: ["Vue.js 3", "Vite", "Pinia", "PrimeVue", "Element Plus", "i18n"],
      featured: true,
      liveUrl: "https://saaf.com.sa/",
      githubUrl: null,
      proofNote: null,
      caseStudy: null,
    },
    {
      id: "jeblah",
      title: "Jeblah Website",
      description:
        "Booking commerce—bilingual RTL/LTR storefront with OTP auth and tuned data loading.",
      highlights: [
        "OTP auth and session-safe flows across booking and checkout",
        "RTL/LTR layouts and i18n without splitting the component tree",
        "Composable-driven caching for gallery, reviews, and catalog APIs",
        "Unified product surfaces with a shared component library and layout system",
      ],
      tech: ["Nuxt 4", "Vue.js", "TypeScript", "Pinia", "Nuxt UI", "i18n"],
      featured: false,
      liveUrl: null,
      githubUrl: null,
      proofNote: null,
      caseStudy: null,
    },
    {
      id: "pawsket",
      title: "Pawsket - Pet Supplies E-commerce",
      description:
        "Live pet-supplies storefront—catalog, cart, and checkout wired to production APIs.",
      highlights: [
        "Cart and checkout UI with API-driven inventory and pricing updates",
        "Category and listing pages built for fast browsing on mobile and desktop",
        "Reusable form and table patterns across merchandising flows",
      ],
      tech: ["Vue.js", "Pinia", "Element Plus", "Bootstrap"],
      featured: false,
      liveUrl: "https://www.pawsket.com/",
      githubUrl: null,
      proofNote: null,
      caseStudy: null,
    },
    {
      id: "kec",
      title: "KEC - Knowledge Economic City",
      description:
        "Vision 2030 flagship city site—SSR storytelling for investors and residents in Madinah.",
      highlights: [
        "Server-rendered delivery for SEO-heavy destination and investment content",
        "Composable content sections for districts, lifestyle, and opportunities",
        "Utility-first styling for a fast, editorial marketing experience",
      ],
      tech: ["Nuxt 4", "Nuxt UI", "Nuxt Server", "Tailwind CSS"],
      featured: false,
      liveUrl: "https://kec-site.neop.co/",
      githubUrl: null,
      proofNote: null,
      caseStudy: null,
    },
    {
      id: "napeeh-app",
      title: "Napeeh - Exam Management Platform",
      description:
        "Exam management platform with component-based architecture, delivering enhanced scalability and performance across all user roles.",
      highlights: [
        "Led migration from monolithic architecture to SPA",
        "Implemented component-based architecture for maintainable code",
        "Ensured cross-browser compatibility and optimized performance",
      ],
      tech: ["Nuxt 4", "Nuxt UI", "tailwindcss", "Pinia", "RESTful APIs", "HTML/CSS"],
      featured: false,
      liveUrl: "https://napeeh.netlify.app/",
      githubUrl: null,
      proofNote: null,
      caseStudy: null,
    },
    {
      id: "zad-agency",
      title: "Zad Agency",
      description:
        "High-performance, multilingual marketing site with SSR for fast load times and enhanced SEO.",
      highlights: [
        "Optimized assets with WebP support reducing load times",
        "Customized theme components for consistent branding",
      ],
      tech: ["Nuxt 3", "Vue.js", "Vuetify", "Pinia", "i18n"],
      featured: false,
      liveUrl: "https://zad-agency.com/",
      githubUrl: null,
      proofNote: null,
      caseStudy: null,
    },
    {
      id: "swiftbuy",
      title: "SwiftBuy",
      description:
        "Responsive e-commerce web app with authentication, dynamic product browsing, and real-time cart management.",
      highlights: [
        "Admin dashboard with role-based access and CRUD operations",
        "RESTful APIs with JWT authentication and reactive client state for cart and catalog",
      ],
      tech: ["Angular 17", "TypeScript", "RxJS", "Bootstrap"],
      featured: false,
      liveUrl: null,
      githubUrl: "https://github.com/Khaled-Abdelbaset/SwiftBuy",
      proofNote: null,
      caseStudy: null,
    },
    {
      id: "restaurant-reservations",
      title: "Dining Tables Reservation",
      description:
        "Client for managing restaurant reservations with booking calendars and table management.",
      highlights: [
        "Real-time updates for enhanced user engagement",
        "Centralized client state and lazy loading optimization",
      ],
      tech: ["React", "Bootstrap", "Material UI", "Redux", "Laravel"],
      featured: false,
      liveUrl: null,
      githubUrl: "https://github.com/Khaled-Abdelbaset/Restaurants-Reservations",
      proofNote: null,
      caseStudy: null,
    },
  ],
  contactInfo: [
    { id: "email", type: "email", label: "Email", value: email, href: mailtoHref },
    { id: "phone", type: "phone", label: "Phone", value: phone, href: telHref },
    { id: "location", type: "location", label: "Location", value: location, href: null },
  ],
  socialLinks: [
    {
      id: "linkedin",
      href: "https://www.linkedin.com/in/khaled-abdelbaset/",
      label: "LinkedIn",
    },
    {
      id: "github",
      href: "https://github.com/Khaled-Abdelbaset",
      label: "GitHub",
    },
    {
      id: "email",
      href: mailtoHref,
      label: "Email",
    },
    {
      id: "phone",
      href: telHref,
      label: "Phone",
    },
  ],
} satisfies Portfolio;

export const portfolio: Portfolio = portfolioSchema.parse(rawPortfolio);

export const {
  siteMeta,
  navItems,
  roles,
  skillCategories,
  stateManagement,
  experiences,
  projects,
  contactInfo,
  socialLinks,
} = portfolio;

export function getProjectByCaseStudySlug(slug: string) {
  return projects.find((p) => p.caseStudy?.slug === slug);
}
