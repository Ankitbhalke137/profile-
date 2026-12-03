import {
  ProjectSchema,
  SiteSchema,
  NavItemSchema,
  SkillGroupSchema,
  ExperienceSchema,
  EducationSchema,
  StatSchema,
  type Project,
  type Site,
  type NavItem,
  type SkillGroup,
  type Experience,
  type Education,
  type Stat,
} from "@/lib/content/schemas";

import siteJson from "@/content/site.json";
import navJson from "@/content/nav.json";
import skillsJson from "@/content/skills.json";
import experienceJson from "@/content/experience.json";
import educationJson from "@/content/education.json";
import statsJson from "@/content/stats.json";
import classforgeJson from "@/content/projects/classforge.json";
import voicecallJson from "@/content/projects/voicecall.json";
import eduspearJson from "@/content/projects/eduspear.json";
import liveNewsFeedJson from "@/content/projects/live-news-feed.json";
import expenseTrackerJson from "@/content/projects/expense-tracker.json";
import socialMediaDbmsJson from "@/content/projects/social-media-dbms.json";

export const site: Site = SiteSchema.parse(siteJson);
export const navLinks: NavItem[] = NavItemSchema.array().parse(navJson);
export const skillGroups: SkillGroup[] = SkillGroupSchema.array().parse(skillsJson);
export const experience: Experience[] = ExperienceSchema.array().parse(experienceJson);
export const education: Education[] = EducationSchema.array().parse(educationJson);
export const stats: Stat[] = StatSchema.array().parse(statsJson);

export const projects: Project[] = [
  ProjectSchema.parse(classforgeJson),
  ProjectSchema.parse(voicecallJson),
  ProjectSchema.parse(eduspearJson),
  ProjectSchema.parse(liveNewsFeedJson),
  ProjectSchema.parse(expenseTrackerJson),
  ProjectSchema.parse(socialMediaDbmsJson),
];

export const categories = [
  "All",
  "Full-stack",
  "Realtime",
  "Security",
  "Frontend",
  "Database",
] as const;

export type ProjectCategory = (typeof categories)[number];
