import { z } from "zod";
import { contactFormSchema } from "../../shared/contact-schema.js";

export type ContactApiResult = {
  status: number;
  body: { ok?: true; error?: string; fields?: Record<string, string[] | undefined> };
};

function isHoneypotFilled(payload: unknown): boolean {
  if (typeof payload !== "object" || payload === null) return false;
  const { botField } = payload as { botField?: unknown };
  return typeof botField === "string" && botField.trim() !== "";
}

/** Line breaks in header-like values could forge extra lines in the email. */
function toSingleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ");
}

export async function processContactSubmission(payload: unknown): Promise<ContactApiResult> {
  if (isHoneypotFilled(payload)) {
    return { status: 200, body: { ok: true } };
  }

  const parsed = contactFormSchema.safeParse(payload);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return {
      status: 400,
      body: {
        error: `${issue.path.join(".") || "body"}: ${issue.message}`,
        fields: z.flattenError(parsed.error).fieldErrors,
      },
    };
  }
  const { email, message } = parsed.data;
  const name = toSingleLine(parsed.data.name);
  const subject = toSingleLine(parsed.data.subject);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error("[contact] missing RESEND_API_KEY, CONTACT_TO_EMAIL, or CONTACT_FROM_EMAIL");
    return { status: 503, body: { error: "Contact form is not configured" } };
  }

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `[Portfolio] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });

  if (!resendResponse.ok) {
    const detail = await resendResponse.text().catch(() => "");
    console.error("[contact] Resend error", resendResponse.status, detail);
    return { status: 502, body: { error: "Failed to send message" } };
  }

  return { status: 200, body: { ok: true } };
}
