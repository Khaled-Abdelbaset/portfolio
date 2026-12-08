import { z } from "zod";
import { SECTION_IDS } from "@/lib/constants";

export const socialLinkSchema = z.object({
  id: z.enum(["linkedin", "github", "email", "phone"]),
  href: z.url().or(z.string().startsWith("mailto:")).or(z.string().startsWith("tel:")),
  label: z.string(),
});

export const navItemSchema = z.object({
  label: z.string(),
  href: z.templateLiteral(["#", z.enum(SECTION_IDS)]),
});

export const caseStudyDetailSchema = z.object({
  slug: z.string(),
  problem: z.string(),
  role: z.string(),
  approach: z.array(z.string()),
  impact: z.array(z.string()),
  constraints: z.string().nullable(),
  architectureNotes: z.string().nullable(),
});

export const projectSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  highlights: z.array(z.string()),
  tech: z.array(z.string()),
  featured: z.boolean(),
  liveUrl: z.url().nullable(),
  githubUrl: z.url().nullable(),
  proofNote: z.string().nullable(),
  caseStudy: caseStudyDetailSchema.nullable(),
});

export const experienceSchema = z.object({
  id: z.string(),
  company: z.string(),
  companyUrl: z.url().nullable(),
  role: z.string(),
  location: z.string(),
  period: z.string(),
  current: z.boolean(),
  /** `false` keeps a role in the data but hides it from the page. */
  visible: z.boolean(),
  highlights: z.array(z.string()),
  tech: z.array(z.string()),
});

export const skillCategorySchema = z.object({
  id: z.string(),
  icon: z.enum(["code", "palette", "server", "wrench"]),
  title: z.string(),
  skills: z.array(z.string()),
});

export const contactInfoSchema = z.object({
  id: z.string(),
  type: z.enum(["email", "phone", "location"]),
  label: z.string(),
  value: z.string(),
  href: z.string().nullable(),
});

export const siteMetaSchema = z.object({
  name: z.string(),
  fullName: z.string(),
  title: z.string(),
  tagline: z.string(),
  summary: z.string(),
  whatsappMessage: z.string(),
  location: z.string(),
  availability: z.string(),
  logoMonogram: z.string(),
  cvDownloadUrl: z.url().startsWith("https://drive.google.com/"),
  liveUrl: z.url().or(z.literal("")),
  repoUrl: z.url().or(z.literal("")),
  email: z.email(),
  phone: z.string(),
  ogImageUrl: z.url().or(z.literal("")).or(z.string().startsWith("/")),
  skillsSubtitle: z.string(),
});

export const portfolioSchema = z.object({
  siteMeta: siteMetaSchema,

  navItems: z.array(navItemSchema),
  roles: z.array(z.string()),
  skillCategories: z.array(skillCategorySchema),
  stateManagement: z.array(z.string()),
  experiences: z.array(experienceSchema),
  projects: z.array(projectSchema),
  contactInfo: z.array(contactInfoSchema),
  socialLinks: z.array(socialLinkSchema),
});

export type SocialLink = z.infer<typeof socialLinkSchema>;
export type NavItem = z.infer<typeof navItemSchema>;
export type CaseStudyDetail = z.infer<typeof caseStudyDetailSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type SkillCategory = z.infer<typeof skillCategorySchema>;
export type ContactInfo = z.infer<typeof contactInfoSchema>;
export type SiteMeta = z.infer<typeof siteMetaSchema>;
export type Portfolio = z.infer<typeof portfolioSchema>;
