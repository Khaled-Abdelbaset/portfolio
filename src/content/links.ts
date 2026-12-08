import type { Portfolio } from "./schemas";
import { email, location, mailtoHref, phone, telHref } from "./contact-details";

export const contactInfo = [
  { id: "email", type: "email", label: "Email", value: email, href: mailtoHref },
  { id: "phone", type: "phone", label: "Phone", value: phone, href: telHref },
  { id: "location", type: "location", label: "Location", value: location, href: null },
] satisfies Portfolio["contactInfo"];

export const socialLinks = [
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/khaled-abdelbaset/",
    label: "LinkedIn",
  },
  {
    id: "github",
    href: "https://github.com/Khaled-Abdelbaset",
    label: "GitHub",
  },
  {
    id: "email",
    href: mailtoHref,
    label: "Email",
  },
  {
    id: "phone",
    href: telHref,
    label: "Phone",
  },
] satisfies Portfolio["socialLinks"];
