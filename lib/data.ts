// Backwards-compatible shim — re-exports from the content layer.
// All content now lives in /content and is validated by Zod at build time.
// See lib/content/data.ts for the source of truth.

import { categories } from "@/lib/content/data";

export {
  site,
  navLinks,
  projects,
  categories,
  skillGroups,
  experience,
  education,
  stats,
} from "@/lib/content/data";

export type {
  Project,
  Site,
  SkillGroup,
  Experience,
  Education,
  Stat,
  NavItem,
} from "@/lib/content/schemas";

export type ProjectVisual =
  | "classforge"
  | "voicecall"
  | "eduspear"
  | "news"
  | "finance"
  | "dbms";

export type ProjectCategory = (typeof categories)[number];
