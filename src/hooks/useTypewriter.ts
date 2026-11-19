import { useEffect, useRef, useState } from "react";

type UseTypewriterOptions = {
  roles: string[];
  typeDelay?: number;
  deleteDelay?: number;
  pauseMs?: number;
};

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useTypewriter({
  roles,
  typeDelay = 100,
  deleteDelay = 50,
  pauseMs = 2000,
}: UseTypewriterOptions) {
  const reducedMotion = prefersReducedMotion();
  const [displayText, setDisplayText] = useState(() => (reducedMotion ? (roles[0] ?? "") : ""));
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const pauseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const role = roles[roleIndex] ?? "";
    const delay = isDeleting ? deleteDelay : typeDelay;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < role.length) {
          setDisplayText(role.slice(0, displayText.length + 1));
        } else if (!pauseTimerRef.current) {
          pauseTimerRef.current = window.setTimeout(() => {
            pauseTimerRef.current = null;
            setIsDeleting(true);
          }, pauseMs);
        }
      } else if (displayText.length > 0) {
        setDisplayText(displayText.slice(0, -1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, delay);

    return () => {
      window.clearTimeout(timer);
      if (pauseTimerRef.current) {
        window.clearTimeout(pauseTimerRef.current);
        pauseTimerRef.current = null;
      }
    };
  }, [displayText, deleteDelay, isDeleting, pauseMs, reducedMotion, roleIndex, roles, typeDelay]);

  return { displayText, reducedMotion };
}