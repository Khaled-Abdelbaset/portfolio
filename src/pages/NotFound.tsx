import { Link } from "react-router-dom";
import { PageMeta } from "@/components/shared/PageMeta";
import { siteMeta } from "@/content/portfolio";
import { PageLayout } from "@/components/layout/PageLayout";

const NotFound = () => (
  <PageLayout className="min-h-screen flex items-center justify-center section-pad px-6">
    <PageMeta
      title={`Page not found | ${siteMeta.name}`}
      description="The page you were looking for does not exist."
      path="/404"
      noIndex
    />
    <div className="surface-card rounded-2xl p-10 max-w-md w-full text-center">
      <p className="font-mono text-primary text-sm mb-3">404</p>
      <h1 className="text-2xl font-bold mb-3 font-[family-name:var(--font-display)]">
        Page not found
      </h1>
      <p className="text-muted-foreground mb-8 text-pretty">
        That route doesn&apos;t exist. Head back to the portfolio home.
      </p>
      <Link
        to="/"
        className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
      >
        Return home
      </Link>
    </div>
  </PageLayout>
);

export default NotFound;
