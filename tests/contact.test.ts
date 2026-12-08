import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "../api/contact";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Hello there",
  message: "A message that is long enough.",
};

const post = (body: string, headers: Record<string, string> = {}) =>
  POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body,
    }),
  );

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  fetchMock.mockReset().mockResolvedValue(new Response("{}", { status: 200 }));
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("RESEND_API_KEY", "test-key");
  vi.stubEnv("CONTACT_TO_EMAIL", "to@example.com");
  vi.stubEnv("CONTACT_FROM_EMAIL", "from@example.com");
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("/api/contact", () => {
  it("sends a valid message through Resend with the visitor as reply-to", async () => {
    const response = await post(JSON.stringify(valid));

    expect(response.status).toBe(200);
    const sent = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body));
    expect(sent).toMatchObject({ to: ["to@example.com"], reply_to: valid.email });
  });

  it("silently accepts honeypot submissions without sending", async () => {
    const response = await post(JSON.stringify({ ...valid, botField: "spam" }));

    expect(response.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each(["{}", "null", "not json", JSON.stringify({ ...valid, email: "nope" })])(
    "rejects %s with 400",
    async (body) => {
      expect((await post(body)).status).toBe(400);
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  it.each([
    [403, { Origin: "https://evil.example" }, JSON.stringify(valid)],
    [415, { "Content-Type": "text/plain" }, JSON.stringify(valid)],
    [413, {}, JSON.stringify({ ...valid, message: "x".repeat(40_000) })],
  ])("refuses the request with %i before sending", async (status, headers, body) => {
    expect((await post(body, headers)).status).toBe(status);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("accepts its own origin and a long non-Latin message", async () => {
    const body = JSON.stringify({ ...valid, message: "م".repeat(5000) });
    expect((await post(body, { Origin: "http://localhost" })).status).toBe(200);
  });

  it("keeps the subject and name on one line", async () => {
    await post(JSON.stringify({ ...valid, name: "Ada\nBcc: x", subject: "Hi\r\nthere" }));

    const sent = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body));
    expect(sent.subject).toBe("[Portfolio] Hi there");
    expect(sent.text).toContain("Name: Ada Bcc: x");
  });

  it("reports which fields failed", async () => {
    const response = await post(JSON.stringify({ ...valid, email: "nope" }));
    expect(await response.json()).toMatchObject({ fields: { email: expect.any(Array) } });
  });

  it("returns 503 when email is not configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await post(JSON.stringify(valid))).status).toBe(503);
  });

  it("returns 502 when Resend rejects the message", async () => {
    fetchMock.mockResolvedValue(new Response("denied", { status: 403 }));
    expect((await post(JSON.stringify(valid))).status).toBe(502);
  });

  it("returns 500 when Resend cannot be reached", async () => {
    fetchMock.mockRejectedValue(new Error("network"));
    expect((await post(JSON.stringify(valid))).status).toBe(500);
  });

  it("answers GET with 405", () => {
    expect(GET().status).toBe(405);
  });
});
