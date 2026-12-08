import { useEffect, useState } from "react";

/**
 * Tracks which section crosses a reading band near the top of the viewport.
 * `sectionIds` must be a stable reference, in document order.
 */
export function useScrollSpy(sectionIds: string[]) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    const inBand = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target.id);
          else inBand.delete(entry.target.id);
        }
        const current = [...sectionIds].reverse().find((id) => inBand.has(id));
        if (current) setActiveId(current);
      },
      { rootMargin: "-120px 0px -60% 0px" },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
