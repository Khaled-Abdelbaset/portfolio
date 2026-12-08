import type { ComponentProps, MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { scrollToSection } from "@/lib/scroll-to-section";

function normalizeHash(section: string): string {
  return section.startsWith("#") ? section : `#${section}`;
}

type HomeSectionLinkProps = Omit<ComponentProps<"a">, "href"> & {
  section: string;
};

export function HomeSectionLink({ section, onClick, children, ...rest }: HomeSectionLinkProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const hash = normalizeHash(section);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onClick?.(e);

    if (location.pathname === "/") {
      scrollToSection(hash);
      window.history.pushState(null, "", hash);
      return;
    }

    navigate({ pathname: "/", hash: hash.slice(1) });
  };

  return (
    <a href={`/${hash}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
