const DEFAULT_OFFSET = 88;

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToSection(selector: string, offset = DEFAULT_OFFSET): void {
  const el = document.querySelector(selector);
  if (!el || !(el instanceof HTMLElement)) return;

  const top = el.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({
    top,
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });

  if (!prefersReducedMotion()) {
    el.classList.add("section-in-view");
    window.setTimeout(() => el.classList.remove("section-in-view"), 1000);
  }
}