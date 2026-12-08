import { expect, it } from "vitest";
import { getWhatsAppUrl } from "@/lib/contact-links";

it("builds a wa.me link with a digits-only number", () => {
  expect(getWhatsAppUrl()).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
});
