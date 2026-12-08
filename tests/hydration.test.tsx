// @vitest-environment jsdom
import { act } from "react";
import { hydrateRoot, type Root } from "react-dom/client";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { render } from "@/entry-server";
import { ROUTE_PATHS } from "@/lib/route-meta";

let reducedMotion = false;
let root: Root | undefined;

beforeAll(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reducedMotion && query.includes("reduced-motion"),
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

afterEach(() => {
  act(() => root?.unmount());
  document.body.innerHTML = "";
});

describe.each([false, true])("hydration (reduced motion: %s)", (reduced) => {
  it.each([...ROUTE_PATHS, "/missing"])("matches the prerendered HTML for %s", async (path) => {
    reducedMotion = reduced;
    window.history.pushState(null, "", path);
    const container = document.body.appendChild(document.createElement("div"));
    container.innerHTML = render(path);
    const onRecoverableError = vi.fn();

    await act(async () => {
      root = hydrateRoot(container, <App />, { onRecoverableError });
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
  });
});
