export type ContactFormProvider = "vercel" | "netlify";

/** Vercel API route is default; set `VITE_CONTACT_FORM_PROVIDER=netlify` on Netlify builds. */
export function getContactFormProvider(): ContactFormProvider {
  const configured = import.meta.env.VITE_CONTACT_FORM_PROVIDER;
  return configured === "netlify" ? "netlify" : "vercel";
}

export function isNetlifyContactForm(): boolean {
  return getContactFormProvider() === "netlify";
}