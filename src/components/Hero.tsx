import { useEffect, useState } from "react"
import { Github, Linkedin, Mail, MapPin, Phone, Download } from "lucide-react"

const roles = [
  "Frontend Developer",
  "Vue/Nuxt Developer",
  "Angular Developer",
  "UI/UX Enthusiast",
  "DevOps Enthusiast"
]

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const role = roles[currentRole]
    const typeSpeed = isDeleting ? 50 : 100

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < role.length) {
          setDisplayText(role.slice(0, displayText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
        } else {
          setIsDeleting(false)
          setCurrentRole((prev) => (prev + 1) % roles.length)
        }
      }
    }, typeSpeed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentRole])

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(var(--primary)/0.15)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_hsl(var(--accent)/0.1)_0%,_transparent_50%)]" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: "60px 60px"
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl floating" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl floating"
        style={{ animationDelay: "-3s" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Terminal-style intro */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 opacity-0 animate-fade-in">
            <span className="w-2 h-2 bg-primary rounded-full pulse-glow" />
            <span className="font-mono text-sm text-muted-foreground">
              Available for opportunities
            </span>
          </div>

          {/* Name */}
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="text-foreground">Khaled</span>
            <br />
            <span className="gradient-text">Abdelbaset</span>
          </h1>

          {/* Animated role */}
          <div
            className="h-12 md:h-16 flex items-center justify-center mb-8 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="text-xl md:text-3xl font-mono text-primary glow-text">
              {"<"}
              {displayText}
              <span className="terminal-cursor" />
              {"/>"}
            </span>
          </div>

          {/* Summary */}
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed opacity-0 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            Mid-Level Frontend Developer with{" "}
            <span className="text-primary font-semibold">+2 years</span> of
            experience designing scalable apps, optimizing performance, and
            delivering high-quality user interfaces.
          </p>

          {/* Location */}
          <div
            className="flex items-center justify-center gap-2 text-muted-foreground mb-10 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <MapPin size={18} className="text-primary" />
            <span>Mansoura, Egypt</span>
          </div>

          {/* Download CV Button */}
          <div
            className="flex justify-center mb-10 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.45s" }}
          >
            <a
              href="https://drive.google.com/uc?export=download&id=1dPImEMkv5xIsAZ_c9ivdvVGPYriSdY-c"
              download
              className="group relative inline-flex items-center gap-3 px-8 py-4 glass rounded-xl card-hover overflow-hidden"
            >
              {/* Gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Button content */}
              <Download
                size={20}
                className="text-primary group-hover:scale-110 transition-transform duration-300 relative z-10"
              />
              <span className="font-semibold text-lg gradient-text relative z-10">
                Download CV
              </span>

              {/* Animated shine effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </a>
          </div>

          {/* Social links */}
          <div
            className="flex items-center justify-center gap-4 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            <a
              href="https://www.linkedin.com/in/khaled-abdelbaset/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 glass rounded-xl card-hover group"
            >
              <Linkedin
                size={24}
                className="text-muted-foreground group-hover:text-primary transition-colors"
              />
            </a>
            <a
              href="https://github.com/Khaled-Abdelbaset"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 glass rounded-xl card-hover group"
            >
              <Github
                size={24}
                className="text-muted-foreground group-hover:text-primary transition-colors"
              />
            </a>
            <a
              href="mailto:khaledabdelbaset98@gmail.com"
              className="p-4 glass rounded-xl card-hover group"
            >
              <Mail
                size={24}
                className="text-muted-foreground group-hover:text-primary transition-colors"
              />
            </a>
            <a
              href="tel:+201554660341"
              className="p-4 glass rounded-xl card-hover group"
            >
              <Phone
                size={24}
                className="text-muted-foreground group-hover:text-primary transition-colors"
              />
            </a>
          </div>

          {/* Scroll indicator */}
          {/* <div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.8s" }}
          >
            <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
              <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
            </div>
          </div> */}
        </div>
      </div>
    </section>
  )
}

export default Hero
