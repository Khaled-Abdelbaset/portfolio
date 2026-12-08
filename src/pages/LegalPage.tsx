import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { PageMeta } from "@/components/shared/PageMeta";
import { siteMeta } from "@/content/portfolio";
import { PageLayout } from "@/components/layout/PageLayout";

type LegalPageProps = {
  title: string;
  path: string;
  children: ReactNode;
};

export function LegalPage({ title, path, children }: LegalPageProps) {
  return (
    <PageLayout className="min-h-screen section-pad">
      <PageMeta
        title={`${title} | ${siteMeta.name}`}
        description={`${title} for ${siteMeta.name}'s portfolio.`}
        path={path}
      />
      <div className="content-shell max-w-[var(--measure)]">
        <h1 className="text-3xl font-bold mb-8 font-[family-name:var(--font-display)]">{title}</h1>
        <div className="space-y-4 text-muted-foreground leading-relaxed">{children}</div>
        <p className="mt-12">
          <Link to="/" className="text-primary font-medium hover:underline underline-offset-4">
            ← Back to portfolio
          </Link>
        </p>
      </div>
    </PageLayout>
  );
}
