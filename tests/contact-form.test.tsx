// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeAll, expect, it, vi } from "vitest";
import { Contact } from "@/components/sections/Contact";

const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response("{}"));

beforeAll(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
});

afterEach(cleanup);

it("posts the fields together with the honeypot value", async () => {
  const { container } = render(<Contact />);
  const type = (label: string, value: string) =>
    fireEvent.input(screen.getByLabelText(label), { target: { value } });

  type("Name", "Ada Lovelace");
  type("Email", "ada@example.com");
  type("Subject", "Hello there");
  type("Message", "A message that is long enough.");
  fireEvent.input(container.querySelector('input[name="bot-field"]')!, {
    target: { value: "spam" },
  });
  fireEvent.submit(container.querySelector("form")!);

  await waitFor(() => expect(fetchMock).toHaveBeenCalled());
  expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toMatchObject({
    name: "Ada Lovelace",
    botField: "spam",
  });
});
