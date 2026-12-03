export {
  getSite,
  getNav,
  getSkills,
  getExperience,
  getEducation,
  getStats,
  getCategories,
  getProjects,
  getProject,
  createProjectAction,
  updateProjectAction,
  deleteProjectAction,
  type ActionResult,
} from "@/lib/content/loader";

export type {
  Project,
  Site,
  NavItem,
  SkillGroup,
  Experience,
  Education,
  Stat,
  Category,
} from "@/lib/content/schemas";
