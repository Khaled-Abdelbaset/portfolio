import type { ReactNode } from "react";
import { SkipLink } from "@/components/shared/SkipLink";
import { cn } from "@/lib/utils";

type PageLayoutProps = {
  children: ReactNode;
  /** Rendered before and after `<main>` so they stay outside the main landmark. */
  header?: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export function PageLayout({ children, header, footer, className }: PageLayoutProps) {
  return (
    <>
      <SkipLink />
      {header}
      <main id="main-content" tabIndex={-1} className={cn("bg-background outline-none", className)}>
        {children}
      </main>
      {footer}
    </>
  );
}
