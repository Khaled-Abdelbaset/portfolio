const FADE_MS = 550;

let transitionLock = false;

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function readPageBackground(): string {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--background").trim();
  if (raw) return `hsl(${raw})`;
  return getComputedStyle(document.body).backgroundColor;
}

export function withThemeTransition(run: () => void): void {
  if (prefersReducedMotion()) {
    run();
    return;
  }

  if (transitionLock) {
    run();
    return;
  }

  transitionLock = true;

  const overlay = document.createElement("div");
  overlay.setAttribute("aria-hidden", "true");
  overlay.className = "theme-crossfade";
  overlay.style.backgroundColor = readPageBackground();

  document.body.appendChild(overlay);
  overlay.getBoundingClientRect();

  const release = () => {
    transitionLock = false;
    if (overlay.isConnected) overlay.remove();
  };

  const fallbackTimer = window.setTimeout(release, FADE_MS + 150);

  overlay.addEventListener(
    "transitionend",
    (event) => {
      if (event.propertyName !== "opacity") return;
      window.clearTimeout(fallbackTimer);
      release();
    },
    { once: true },
  );

  requestAnimationFrame(() => {
    run();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        overlay.classList.add("is-fading");
      });
    });
  });
}