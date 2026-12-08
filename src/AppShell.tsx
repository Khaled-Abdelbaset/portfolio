import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import CaseStudy from "./pages/CaseStudy";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

/** Everything except the router, which differs between the browser and prerendering. */
export function AppShell({ router }: { router: (routes: ReactNode) => ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <Toaster />
      {router(
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>,
      )}
    </ThemeProvider>
  );
}
