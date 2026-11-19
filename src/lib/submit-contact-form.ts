import type { ContactFormValues } from "@/lib/contact-form-schema";

/** Vercel (`api/contact`) and Netlify (`netlify/functions/contact` + redirect) both use Resend. */
export async function submitContactForm(
  values: ContactFormValues,
  honeypot: string,
): Promise<void> {
  if (honeypot.trim()) {
    return;
  }

  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: values.name,
      email: values.email,
      subject: values.subject,
      message: values.message,
      botField: honeypot,
    }),
  });

  if (!response.ok) {
    let message = "Form submission failed";
    try {
      const data = (await response.json()) as { error?: string };
      if (data.error) message = data.error;
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }
}