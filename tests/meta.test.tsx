// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { PageMeta } from "@/components/shared/PageMeta";
import { getCaseStudyDescription } from "@/lib/seo";

afterEach(cleanup);

const robots = () => document.querySelector('meta[name="robots"]')?.getAttribute("content");

it("clears noindex when the next page is indexable", () => {
  render(<PageMeta title="Missing" description="d" path="/404" noIndex />);
  expect(robots()).toBe("noindex");

  cleanup();
  render(<PageMeta title="Home" description="d" path="/" />);
  expect(robots()).toContain("index, follow");
  expect(document.title).toBe("Home");
});

it("keeps case study descriptions within 160 characters", () => {
  expect(getCaseStudyDescription("a".repeat(120), "b".repeat(120))).toHaveLength(160);
});
