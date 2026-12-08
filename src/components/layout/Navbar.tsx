import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { navItems, siteMeta } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Button } from "@/components/ui/button";
import { HomeSectionLink } from "@/components/shared/HomeSectionLink";

const sectionIds = navItems.map((item) => item.href.slice(1));

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuId = useId();
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const activeSection = useScrollSpy(sectionIds);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsMobileMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isMobileMenuOpen]);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav
      ref={navRef}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        "bg-background/92 backdrop-blur-sm border-b border-border/50",
        isScrolled ? "py-3 shadow-sm" : "py-5",
      )}
      aria-label="Main"
    >
      <div className="content-shell">
        <div className="flex items-center justify-between gap-4">
          <HomeSectionLink
            section="#home"
            className="text-2xl font-bold font-mono rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label={`${siteMeta.name}, home`}
            onClick={closeMenu}
          >
            <span className="text-primary">{"<"}</span>
            <span className="text-foreground">{siteMeta.logoMonogram}</span>
            <span className="text-primary">{"/>"}</span>
          </HomeSectionLink>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const id = item.href.slice(1);
              const isActive = activeSection === id;
              return (
                <HomeSectionLink
                  key={item.href}
                  section={item.href}
                  onClick={closeMenu}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "link-underline font-medium transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive ? "text-primary" : "text-muted-foreground hover:text-primary",
                  )}
                >
                  {item.label}
                </HomeSectionLink>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <Button asChild>
              <HomeSectionLink section="#contact" onClick={closeMenu}>
                Let&apos;s Talk
              </HomeSectionLink>
            </Button>
          </div>

          <div className="flex md:hidden items-center gap-1">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              className="p-2 text-foreground"
              aria-expanded={isMobileMenuOpen}
              aria-controls={menuId}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMobileMenuOpen((open) => !open)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div
          id={menuId}
          role="region"
          aria-label="Mobile navigation"
          aria-hidden={!isMobileMenuOpen}
          inert={!isMobileMenuOpen}
          className={cn(
            "md:hidden absolute top-full left-0 right-0 bg-card border-b border-border overflow-hidden transition-all duration-300",
            isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
          )}
        >
          <div className="py-4 px-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <HomeSectionLink
                key={item.href}
                section={item.href}
                onClick={closeMenu}
                className="text-muted-foreground hover:text-primary transition-colors py-2"
              >
                {item.label}
              </HomeSectionLink>
            ))}
            <Button asChild className="w-full">
              <HomeSectionLink section="#contact" onClick={closeMenu}>
                Let&apos;s Talk
              </HomeSectionLink>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
