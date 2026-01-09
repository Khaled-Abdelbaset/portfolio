import { Code2, Palette, Server, Wrench } from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Languages",
    skills: ["JavaScript (ES6+)", "Node.js", "TypeScript", "HTML5", "CSS3/SCSS"],
  },
  {
    icon: Palette,
    title: "Frontend",
    skills: ["Vue.js", "Nuxt.js", "Angular", "React"],
  },
  {
    icon: Wrench,
    title: "UI Libraries",
    skills: ["Tailwind CSS", "Bootstrap", "NuxtUI", "shadcn", "PrimeVue", "Element Plus", "Vuetify"],
  },
  {
    icon: Server,
    title: "Tools & DevOps",
    skills: ["Vite", "Webpack", "Git/GitLab", "CI/CD", "Nginx", "Apache", "PM2"],
  },
];

const stateManagement = ["Pinia", "Vuex", "RxJS", "Redux"];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(var(--primary)/0.05)_0%,_transparent_70%)]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-primary text-sm tracking-wider">{"// WHAT I DO"}</span>
          <h2 className="section-title mt-2">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Proficient with modern JavaScript ecosystems, SSR/SPA best practices, 
            and production deployments.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="glass rounded-2xl p-6 card-hover opacity-0 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <category.icon className="text-primary" size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="tech-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* State Management */}
        <div className="glass rounded-2xl p-8 text-center opacity-0 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <h3 className="text-lg font-semibold mb-6">State Management</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {stateManagement.map((item) => (
              <span
                key={item}
                className="px-6 py-3 rounded-xl bg-primary/10 border border-primary/30 text-primary font-mono font-medium hover:bg-primary/20 transition-colors cursor-default"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
