import { processContactSubmission, type ContactPayload } from "../server/contact/process-contact.js";

async function handle(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  let payload: ContactPayload = {};
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    payload = {};
  }

  try {
    const result = await processContactSubmission(payload);
    return Response.json(result.body, { status: result.status });
  } catch (error) {
    console.error("Contact handler failed", error);
    return Response.json({ error: "Failed to send message" }, { status: 500 });
  }
}

/** Vercel invokes `/api` files as Web handlers. A Node `(req, res)` handler crashes with FUNCTION_INVOCATION_FAILED. */
export default {
  fetch(request: Request): Promise<Response> {
    return handle(request);
  },
};

export function POST(request: Request): Promise<Response> {
  return handle(request);
}
