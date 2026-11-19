import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToSection } from "@/lib/scroll-to-section";

/** Scroll to `location.hash` when landing on `/` from another route (e.g. case study → contact). */
export function useScrollHomeHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname !== "/" || !hash) return;

    let cancelled = false;
    const run = () => {
      if (!cancelled) scrollToSection(hash);
    };

    const outer = requestAnimationFrame(() => {
      requestAnimationFrame(run);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(outer);
    };
  }, [pathname, hash]);
}