import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type LegalPageProps = {
  title: string;
  children: ReactNode;
};

export function LegalPage({ title, children }: LegalPageProps) {
  return (
    <main className="min-h-screen section-pad bg-background">
      <div className="content-shell max-w-[var(--measure)]">
        <p className="text-sm text-muted-foreground mb-6 font-mono">
          Draft — review before publishing
        </p>
        <h1 className="text-3xl font-bold mb-8 font-[family-name:var(--font-display)]">{title}</h1>
        <div className="prose prose-neutral dark:prose-invert space-y-4 text-muted-foreground leading-relaxed">
          {children}
        </div>
        <p className="mt-12">
          <Link to="/" className="text-primary font-medium hover:underline underline-offset-4">
            ← Back to portfolio
          </Link>
        </p>
      </div>
    </main>
  );
}
