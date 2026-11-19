import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { ScrollReveal } from "./ScrollReveal";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  background?: ReactNode;
  revealOnScroll?: boolean;
};

export function Section({
  id,
  children,
  className,
  containerClassName,
  background,
  revealOnScroll = true,
}: SectionProps) {
  const content = revealOnScroll ? <ScrollReveal>{children}</ScrollReveal> : children;

  return (
    <section
      id={id}
      className={cn(
        "section-pad relative scroll-mt-24",
        className,
      )}
      aria-labelledby={`${id}-heading`}
    >
      {background}
      <Container className={cn("relative z-10", containerClassName)}>{content}</Container>
    </section>
  );
}