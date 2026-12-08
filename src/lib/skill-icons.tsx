import { Code2, Palette, Server, Wrench, type LucideIcon } from "lucide-react";
import type { SkillCategory } from "@/content/schemas";

const skillIconMap: Record<SkillCategory["icon"], LucideIcon> = {
  code: Code2,
  palette: Palette,
  server: Server,
  wrench: Wrench,
};

export function getSkillIcon(icon: SkillCategory["icon"]): LucideIcon {
  return skillIconMap[icon];
}
