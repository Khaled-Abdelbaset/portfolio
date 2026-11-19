import type { Handler } from "@netlify/functions";
import { processContactSubmission, type ContactPayload } from "../../server/contact/process-contact";

function parseBody(raw: string | null): ContactPayload {
  if (!raw) return {};
  try {
    return JSON.parse(raw) as ContactPayload;
  } catch {
    return {};
  }
}

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  const result = await processContactSubmission(parseBody(event.body));
  return {
    statusCode: result.status,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(result.body),
  };
};