import { ExternalLink, Github, Layers } from "lucide-react"

const projects = [
  {
    title: "SAAF - Fund Management Platform",
    description:
      "Large-scale financial platform with 50+ operational modules including fund management, KYC workflows, investor onboarding, and multi-currency banking.",
    highlights: [
      "Complete portfolio system with order lifecycles and holdings tracking",
      "Dynamic Chart of Accounts with automated double-entry bookkeeping",
      "Dynamic KYC engine with conditional logic and compliance workflows"
    ],
    tech: ["Vue.js 3", "Vite", "Pinia", "PrimeVue", "Element Plus", "i18n"],
    featured: true,
    liveUrl: "https://saaf.neop.co/",
    githubUrl: null
  },
  {
    title: "Jeblah Website",
    description:
      "Multilingual booking and e-commerce platform with full RTL/LTR support, booking workflows, galleries, and reviews system.",
    highlights: [
      "Authentication with OTP verification and session persistence",
      "Custom composables for caching and optimized data fetching"
    ],
    tech: ["Nuxt 4", "Vue.js", "TypeScript", "Pinia", "Nuxt UI", "i18n"],
    featured: true,
    liveUrl: "https://saaf.neop.co/",
    githubUrl: null
  },
  {
    title: "Pawsket - Pet Supplies E-commerce",
    description:
      "Responsive e-commerce platform for pet supplies with dynamic product listings, category pages, and interactive UI components.",
    highlights: [
      "Developed responsive frontend interfaces ensuring smooth UX across devices",
      "Integrated cart and checkout UI with backend APIs for real-time updates",
      "Collaborated with designers and backend developers for optimized pages"
    ],
    tech: ["Vue.js", "Pinia", "Element Plus", "Bootstrap"],
    featured: false,
    liveUrl: "https://www.pawsket.com/",
    githubUrl: null
  },
  {
    title: "KEC - Knowledge Economic City",
    description:
      "Official website of Knowledge Economic City, a large-scale urban development project in Madinah aligned with Saudi Vision 2030.",
    highlights: [
      "Showcases destinations, lifestyle offerings, and investment opportunities",
      "Master-planned city combining residential, hospitality, retail, and business districts",
      "Modern, informative digital experience with Nuxt 4 and Tailwind CSS"
    ],
    tech: ["Nuxt 4", "Nuxt UI", "Nuxt Server", "Tailwind CSS"],
    featured: false,
    liveUrl: "https://kec-site.neop.co/",
    githubUrl: null
  },
  {
    title: "Napeeh - Exam Management Platform",
    description:
      "Exam management platform with component-based architecture, delivering enhanced scalability and performance across all user roles.",
    highlights: [
      "Led migration from monolithic architecture to SPA",
      "Implemented component-based architecture for maintainable code",
      "Ensured cross-browser compatibility and optimized performance"
    ],
    tech: [
      "Nuxt 4",
      "Nuxt UI",
      "tailwindcss",
      "Pinia",
      "RESTful APIs",
      "HTML/CSS"
    ],
    featured: false,
    liveUrl: "https://napeeh.netlify.app/",
    githubUrl: null
  },
  {
    title: "Zad Agency",
    description:
      "High-performance, multilingual website with Nuxt3, leveraging SSR for fast load times and enhanced SEO.",
    highlights: [
      "Optimized assets with WebP support reducing load times",
      "Customized Vuetify components for consistent branding"
    ],
    tech: ["Nuxt 3", "Vue.js", "Vuetify", "Pinia", "i18n"],
    featured: false,
    liveUrl: "https://zad-agency.com/",
    githubUrl: null
  },
  {
    title: "SwiftBuy",
    description:
      "Responsive e-commerce web app with authentication, dynamic product browsing, and real-time cart management.",
    highlights: [
      "Admin dashboard with role-based access and CRUD operations",
      "RESTful APIs with JWT authentication and RxJS state handling"
    ],
    tech: ["Angular 17", "TypeScript", "RxJS", "Bootstrap"],
    featured: false,
    liveUrl: null,
    githubUrl: "https://github.com/Khaled-Abdelbaset/SwiftBuy"
  },
  {
    title: "Dining Tables Reservation",
    description:
      "React frontend for managing restaurant reservations with booking calendars and table management.",
    highlights: [
      "Real-time updates for enhanced user engagement",
      "Redux for state management and lazy loading optimization"
    ],
    tech: ["React", "Bootstrap", "Material UI", "Redux", "Laravel"],
    featured: false,
    liveUrl: null,
    githubUrl: "https://github.com/Khaled-Abdelbaset/Restaurants-Reservations"
  }
]

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_hsl(var(--primary)/0.05)_0%,_transparent_50%)]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-primary text-sm tracking-wider">
            {"// WHAT I'VE BUILT"}
          </span>
          <h2 className="section-title mt-2">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            A selection of projects that showcase my skills and experience.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {projects
            .filter((p) => p.featured)
            .map((project, index) => (
              <div
                key={project.title}
                className="glass rounded-2xl p-8 card-hover group opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Layers className="text-primary" size={24} />
                  </div>
                  <div className="flex gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-muted-foreground hover:text-primary transition-colors"
                        aria-label="View on GitHub"
                      >
                        <Github size={20} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-muted-foreground hover:text-primary transition-colors"
                        aria-label="View live project"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2 mb-6">
                  {project.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="text-sm text-muted-foreground flex items-start gap-2"
                    >
                      <span className="text-primary mt-1">▹</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-tag text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
        </div>

        {/* Other Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects
            .filter((p) => !p.featured)
            .map((project, index) => (
              <div
                key={project.title}
                className="glass rounded-2xl p-6 card-hover group opacity-0 animate-fade-in"
                style={{ animationDelay: `${(index + 2) * 0.15}s` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Layers className="text-primary" size={20} />
                  </div>
                  <div className="flex gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-muted-foreground hover:text-primary transition-colors"
                        aria-label="View on GitHub"
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-muted-foreground hover:text-primary transition-colors"
                        aria-label="View live project"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-mono text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
