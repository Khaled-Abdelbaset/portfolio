import { Github, Linkedin, Mail, Phone } from "lucide-react";
import type { SocialLink } from "@/content/schemas";
import { cn } from "@/lib/utils";

const iconByLabel: Record<string, typeof Github> = {
  LinkedIn: Linkedin,
  GitHub: Github,
  Email: Mail,
  Phone: Phone,
};

type SocialLinksProps = {
  links: SocialLink[];
  className?: string;
  iconSize?: number;
  variant?: "hero" | "compact";
};

export function SocialLinks({ links, className, iconSize = 24, variant = "hero" }: SocialLinksProps) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      {links.map((link) => {
        const Icon = iconByLabel[link.label] ?? Mail;
        const isExternal = link.href.startsWith("http");

        return (
          <a
            key={link.id}
            href={link.href}
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            aria-label={link.label}
            className={cn(
              "group transition-colors",
              variant === "hero"
                ? "p-4 surface-card rounded-xl card-hover"
                : "w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20",
            )}
          >
            <Icon
              size={iconSize}
              className="text-muted-foreground group-hover:text-primary transition-colors"
            />
          </a>
        );
      })}
    </div>
  );
}