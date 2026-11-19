import { processContactSubmission, type ContactPayload } from "../server/contact/process-contact";

type VercelRequest = {
  method?: string;
  body?: ContactPayload | string;
};

type VercelResponse = {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
};

function readBody(req: VercelRequest): ContactPayload {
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

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const result = await processContactSubmission(readBody(req));
  return res.status(result.status).json(result.body);
}