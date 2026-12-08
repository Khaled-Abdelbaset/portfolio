import type { MouseEvent } from "react";
import { Heart } from "lucide-react";
import { siteMeta } from "@/content/portfolio";
import { scrollToSection } from "@/lib/scroll-to-section";

const sectionLinks = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
] as const;

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  const onNav = (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <footer className="py-8 border-t border-border/50" role="contentinfo">
      <div className="content-shell">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <a href="#home" className="text-xl font-bold font-mono" onClick={onNav("#home")}>
            <span className="text-primary">{"<"}</span>
            <span className="text-foreground">{siteMeta.logoMonogram}</span>
            <span className="text-primary">{"/>"}</span>
          </a>

          <p className="text-sm text-muted-foreground flex items-center gap-1">
            © {currentYear} {siteMeta.name}. Built with
            <Heart className="text-primary inline" size={14} fill="currentColor" aria-hidden />
          </p>

          <nav
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
            aria-label="Footer"
          >
            {sectionLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-primary transition-colors duration-300"
                onClick={onNav(link.href)}
              >
                {link.label}
              </a>
            ))}
            {legalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
