import { processContactSubmission } from "./_lib/contact.js";
import { readJsonRequest } from "./_lib/request.js";

/** Vercel Web handlers: one named export per HTTP method; other methods get 405 from the platform. */
export async function POST(request: Request): Promise<Response> {
  const read = await readJsonRequest(request);
  if (!read.ok) {
    return Response.json({ error: read.error }, { status: read.status });
  }

  try {
    const result = await processContactSubmission(read.payload);
    return Response.json(result.body, { status: result.status });
  } catch (error) {
    console.error("[contact] handler failed", error);
    return Response.json({ error: "Failed to send message" }, { status: 500 });
  }
}

export function GET(): Response {
  return Response.json(
    { error: "Method not allowed" },
    { status: 405, headers: { Allow: "POST" } },
  );
}
