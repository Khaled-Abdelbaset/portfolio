/** Validates the content modules and is the single import point for the app. */
import { experiences as rawExperiences } from "./experience";
import { contactInfo as rawContactInfo, socialLinks as rawSocialLinks } from "./links";
import { projects as rawProjects } from "./projects";
import { portfolioSchema, type Portfolio } from "./schemas";
import { navItems as rawNavItems, roles as rawRoles, siteMeta as rawSiteMeta } from "./site";
import {
  skillCategories as rawSkillCategories,
  stateManagement as rawStateManagement,
} from "./skills";

const rawPortfolio = {
  siteMeta: rawSiteMeta,
  navItems: rawNavItems,
  roles: rawRoles,
  skillCategories: rawSkillCategories,
  stateManagement: rawStateManagement,
  experiences: rawExperiences,
  projects: rawProjects,
  contactInfo: rawContactInfo,
  socialLinks: rawSocialLinks,
} satisfies Portfolio;

export const portfolio: Portfolio = portfolioSchema.parse(rawPortfolio);

export const {
  siteMeta,
  navItems,
  roles,
  skillCategories,
  stateManagement,
  experiences,
  projects,
  contactInfo,
  socialLinks,
} = portfolio;

export function getProjectByCaseStudySlug(slug: string) {
  return projects.find((p) => p.caseStudy?.slug === slug);
}
