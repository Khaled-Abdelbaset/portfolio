type RequestBody = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  botField?: string;
};

type VercelRequest = {
  method?: string;
  body?: RequestBody | string;
};

type VercelResponse = {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
};

function readBody(req: VercelRequest): RequestBody {
  if (!req.body) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body) as RequestBody;
    } catch {
      return {};
    }
  }
  return req.body;
}

function asTrimmed(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, subject, message, botField } = readBody(req);

  if (asTrimmed(botField, 200)) {
    return res.status(200).json({ ok: true });
  }

  const cleanName = asTrimmed(name, 120);
  const cleanEmail = asTrimmed(email, 254);
  const cleanSubject = asTrimmed(subject, 200);
  const cleanMessage = asTrimmed(message, 5000);

  if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  if (!EMAIL_RE.test(cleanEmail)) {
    return res.status(400).json({ error: "Invalid email" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? "khaledabdelbaset98@gmail.com";
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return res.status(503).json({ error: "Contact form is not configured" });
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
    return res.status(502).json({ error: "Failed to send message" });
  }

  return res.status(200).json({ ok: true });
}