import { z } from "zod";

/** Single source of truth for the contact form, used by the browser and by `api/contact`. */
export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120, "Name is too long"),
  email: z
    .string()
    .trim()
    .pipe(z.email("Enter a valid email address").max(254, "Email is too long")),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters")
    .max(200, "Subject is too long"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message is too long"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
