/** Room for a 5000-character message in any script, plus JSON escaping. */
const MAX_BODY_BYTES = 32 * 1024;

type ReadResult = { ok: true; payload: unknown } | { ok: false; status: number; error: string };

const reject = (status: number, error: string): ReadResult => ({ ok: false, status, error });

/** Browsers send Origin on cross-site POSTs; it must match the host being called. */
function isCrossOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("host") ?? new URL(request.url).host;
  return !URL.canParse(origin) || new URL(origin).host !== host;
}

export async function readJsonRequest(request: Request): Promise<ReadResult> {
  if (isCrossOrigin(request)) return reject(403, "Forbidden origin");

  const type = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (type !== "application/json") return reject(415, "Content-Type must be application/json");

  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) {
    return reject(413, "Message is too large");
  }

  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).length > MAX_BODY_BYTES) {
      return reject(413, "Message is too large");
    }
    return { ok: true, payload: JSON.parse(body) };
  } catch {
    return reject(400, "Invalid JSON");
  }
}
