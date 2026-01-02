import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Neop",
    role: "Frontend Developer",
    location: "Mansoura, Egypt",
    period: "04/2025 – Present",
    current: true,
    highlights: [
      "Developed large-scale web applications with multi-language and RTL/LTR support",
      "Implemented complex modules including dynamic form builders and financial dashboards",
      "Refactored legacy codebases into modular, maintainable architectures",
      "Optimized performance with lazy loading, code-splitting, and route-aware caching",
    ],
    tech: ["Vue 3", "Nuxt 4", "Pinia", "PrimeVue", "Tailwind CSS", "i18n"],
  },
  {
    company: "Rzain",
    role: "Frontend Developer (Part-time)",
    location: "Istanbul, Turkey",
    period: "02/2025 – 06/2025",
    current: false,
    highlights: [
      "Developed an ERP system for accounting and construction management",
      "Implemented complex data visualization dashboards for financial tracking",
      "Built responsive UI components with PrimeVue for consistent UX",
      "Integrated backend APIs to handle large datasets and real-time updates",
    ],
    tech: ["Vue.js", "PrimeVue", "Element Plus", "Pinia", "Chart.js"],
  },
  {
    company: "Spider Tech",
    role: "Frontend Developer",
    location: "Mansoura, Egypt",
    period: "09/2024 – 03/2025",
    current: false,
    highlights: [
      "Developed responsive and interactive web applications using Vue.js and Nuxt.js",
      "Integrated APIs and collaborated with backend teams for smooth data flows",
      "Improved UI/UX through layout optimization and component reusability",
      "Delivered multiple production-ready applications for clients",
    ],
    tech: ["Vue.js", "Nuxt.js", "Pinia", "Vuetify", "Tailwind"],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,_hsl(var(--accent)/0.05)_0%,_transparent_50%)]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-primary text-sm tracking-wider">{"// WHERE I'VE WORKED"}</span>
          <h2 className="section-title mt-2">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Building scalable applications and delivering impactful digital experiences.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <div
              key={exp.company}
              className={`relative flex flex-col md:flex-row gap-8 mb-16 last:mb-0 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary md:-translate-x-1/2 -translate-x-1/2 z-10 pulse-glow" />

              {/* Card */}
              <div
                className={`ml-8 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                } opacity-0 animate-fade-in`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="glass rounded-2xl p-6 card-hover">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-bold">{exp.company}</h3>
                        {exp.current && (
                          <span className="px-2 py-0.5 text-xs font-mono bg-primary/20 text-primary rounded-full">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-primary font-medium">{exp.role}</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Briefcase className="text-primary" size={20} />
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-4">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1.5">▹</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((tech) => (
                      <span key={tech} className="tech-tag text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block md:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
