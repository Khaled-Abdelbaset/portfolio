// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { projects } from "@/content/portfolio";

beforeAll(() => {
  // jsdom lacks these browser APIs.
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
  }));
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(cleanup);

const caseStudy = projects.find((p) => p.caseStudy);

describe("routes", () => {
  it.each([
    ["/", /Khaled/],
    ["/privacy", /Privacy Policy/],
    ["/terms", /Terms of Use/],
    [`/work/${caseStudy?.caseStudy?.slug}`, caseStudy?.title ?? ""],
    ["/missing", /Page not found/],
  ])("renders %s", (path, heading) => {
    window.history.pushState(null, "", path);
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toMatch(heading);
  });
});
