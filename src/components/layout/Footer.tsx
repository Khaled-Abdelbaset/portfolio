import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { HomeSectionLink } from "@/components/shared/HomeSectionLink";
import { navItems, siteMeta } from "@/content/portfolio";

const sectionLinks = navItems.filter((item) => item.href !== "#home" && item.href !== "#contact");

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border/50" role="contentinfo">
      <div className="content-shell">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <HomeSectionLink section="#home" className="text-xl font-bold font-mono">
            <span className="text-primary">{"<"}</span>
            <span className="text-foreground">{siteMeta.logoMonogram}</span>
            <span className="text-primary">{"/>"}</span>
          </HomeSectionLink>

          <p
            className="text-sm text-muted-foreground flex items-center gap-1"
            // The year is baked in at build time and may be newer in the browser.
            suppressHydrationWarning
          >
            © {currentYear} {siteMeta.name}. Built with
            <Heart className="text-primary inline" size={14} fill="currentColor" aria-hidden />
          </p>

          <nav
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
            aria-label="Footer"
          >
            {sectionLinks.map((link) => (
              <HomeSectionLink
                key={link.href}
                section={link.href}
                className="hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </HomeSectionLink>
            ))}
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
