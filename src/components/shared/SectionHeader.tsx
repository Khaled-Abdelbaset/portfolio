import type { ReactNode } from "react";

type SectionHeaderProps = {
  id: string;
  title: ReactNode;
  subtitle: string;
};

export function SectionHeader({ id, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="text-center mb-16">
      <h2 id={`${id}-heading`} className="section-title">
        {title}
      </h2>
      <p className="section-subtitle max-w-2xl mx-auto">{subtitle}</p>
    </div>
  );
}
