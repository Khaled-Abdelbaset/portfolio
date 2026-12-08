import { processContactSubmission, type ContactPayload } from "../server/contact/process-contact.js";

/** Vercel Web handlers: one named export per HTTP method; other methods get 405 from the platform. */
export async function POST(request: Request): Promise<Response> {
  let payload: ContactPayload = {};
  try {
    payload = ((await request.json()) ?? {}) as ContactPayload;
  } catch {
    // Unreadable body: fall through so validation answers with 400.
  }

  try {
    const result = await processContactSubmission(payload);
    return Response.json(result.body, { status: result.status });
  } catch (error) {
    console.error("[contact] handler failed", error);
    return Response.json({ error: "Failed to send message" }, { status: 500 });
  }
}

export function GET(): Response {
  return Response.json({ error: "Method not allowed" }, { status: 405, headers: { Allow: "POST" } });
}
