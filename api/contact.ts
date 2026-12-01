import { processContactSubmission, type ContactPayload } from "../server/contact/process-contact";

type NodeRequest = {
  method?: string;
  body?: ContactPayload | string;
};

type NodeResponse = {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (body?: string) => void;
};

function readBody(req: NodeRequest): ContactPayload {
  if (!req.body) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body) as ContactPayload;
    } catch {
      return {};
    }
  }
  return req.body;
}

/** Vercel’s Node runtime does not attach Express helpers (`res.status`, `res.json`). */
function sendJson(res: NodeResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
}

export default async function handler(req: NodeRequest, res: NodeResponse) {
  if (req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  const result = await processContactSubmission(readBody(req));
  sendJson(res, result.status, result.body);
}
