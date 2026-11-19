export type ContactPayload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  botField?: string;
};

export type ContactApiResult = {
  status: number;
  body: { ok?: true; error?: string };
};

function asTrimmed(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Shared Resend delivery for Vercel and Netlify serverless handlers. */
export async function processContactSubmission(payload: ContactPayload): Promise<ContactApiResult> {
  if (asTrimmed(payload.botField, 200)) {
    return { status: 200, body: { ok: true } };
  }

  const cleanName = asTrimmed(payload.name, 120);
  const cleanEmail = asTrimmed(payload.email, 254);
  const cleanSubject = asTrimmed(payload.subject, 200);
  const cleanMessage = asTrimmed(payload.message, 5000);

  if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
    return { status: 400, body: { error: "Missing required fields" } };
  }

  if (!EMAIL_RE.test(cleanEmail)) {
    return { status: 400, body: { error: "Invalid email" } };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? "khaledabdelbaset98@gmail.com";
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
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
      reply_to: cleanEmail,
      subject: `[Portfolio] ${cleanSubject}`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`,
    }),
  });

  if (!resendResponse.ok) {
    const detail = await resendResponse.text().catch(() => "");
    console.error("Resend error", resendResponse.status, detail);
    return { status: 502, body: { error: "Failed to send message" } };
  }

  return { status: 200, body: { ok: true } };
}