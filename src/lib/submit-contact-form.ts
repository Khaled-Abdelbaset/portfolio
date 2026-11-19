import { getContactFormProvider } from "@/lib/contact-form-config";
import type { ContactFormValues } from "@/lib/contact-form-schema";

export async function submitContactForm(
  values: ContactFormValues,
  honeypot: string,
): Promise<void> {
  if (honeypot.trim()) {
    return;
  }

  const provider = getContactFormProvider();

  if (provider === "netlify") {
    const body = new URLSearchParams({
      "form-name": "contact",
      name: values.name,
      email: values.email,
      subject: values.subject,
      message: values.message,
    });

    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });

    if (!response.ok) {
      throw new Error("Form submission failed");
    }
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