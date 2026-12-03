import { z } from "zod";

export const LinkSchema = z.object({
  live: z.string().url().optional().nullable(),
  source: z.string().url(),
});

export const ProjectSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  title: z.string().min(1).max(100),
  tagline: z.string().min(1).max(160),
  description: z.string().min(1),
  year: z.string().min(4).max(4),
  category: z.enum([
    "Full-stack",
    "Realtime",
    "Security",
    "Frontend",
    "Database",
  ]),
  stack: z.array(z.string()).min(1),
  highlights: z.array(z.string()).min(1),
  challenge: z.string().min(1),
  links: LinkSchema,
  visual: z.string().min(1),
  span: z.string().optional(),
  featured: z.boolean().optional().default(false),
});

export type Project = z.infer<typeof ProjectSchema>;

export const SiteSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  email: z.string().email(),
  location: z.string().min(1),
  github: z.string().url(),
  linkedin: z.string().url(),
  siteUrl: z.string().url(),
});

export type Site = z.infer<typeof SiteSchema>;

export const NavItemSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

export type NavItem = z.infer<typeof NavItemSchema>;

export const SkillGroupSchema = z.object({
  title: z.string().min(1),
  icon: z.string().min(1),
  skills: z.array(z.string()).min(1),
});

export type SkillGroup = z.infer<typeof SkillGroupSchema>;

export const ExperienceSchema = z.object({
  role: z.string().min(1),
  company: z.string().min(1),
  location: z.string().min(1),
  period: z.string().min(1),
  summary: z.string().min(1),
  points: z.array(z.string()).min(1),
});

export type Experience = z.infer<typeof ExperienceSchema>;

export const EducationSchema = z.object({
  school: z.string().min(1),
  degree: z.string().min(1),
  period: z.string().min(1),
  location: z.string().min(1),
  detail: z.string().min(1),
});

export type Education = z.infer<typeof EducationSchema>;

export const StatSchema = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
});

export type Stat = z.infer<typeof StatSchema>;

export const CategoriesSchema = z.array(
  z.enum(["All", "Full-stack", "Realtime", "Security", "Frontend", "Database"])
);

export type Category = "All" | "Full-stack" | "Realtime" | "Security" | "Frontend" | "Database";
