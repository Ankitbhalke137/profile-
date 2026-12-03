"use server";

import * as fs from "fs/promises";
import * as path from "path";
import { z } from "zod";
import { cookies } from "next/headers";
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
import { auth } from "@/lib/auth";

const CONTENT_DIR = path.join(process.cwd(), "content");
const PROJECTS_DIR = path.join(CONTENT_DIR, "projects");

/* ------------------------------------------------------------------ */
/*  Auth helper                                                         */
/* ------------------------------------------------------------------ */

async function requireAuth(): Promise<{ ok: true } | { ok: false; error: string }> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("better-auth.session");
  if (!sessionCookie) {
    return { ok: false, error: "Unauthorized: please sign in to access the CMS." };
  }

  try {
    const session = await auth.api.getSession({
      headers: {
        cookie: cookieStore.toString(),
      },
    });
    if (!session) {
      return { ok: false, error: "Unauthorized: invalid session." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Unauthorized: session validation failed." };
  }
}

/* ------------------------------------------------------------------ */
/*  Read helpers                                                        */
/* ------------------------------------------------------------------ */

async function readJson<T>(filePath: string): Promise<T> {
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw) as T;
}

async function writeJson(filePath: string, data: unknown): Promise<void> {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
}

/* ------------------------------------------------------------------ */
/*  Public read loaders (no auth required)                              */
/* ------------------------------------------------------------------ */

export async function getSite(): Promise<Site> {
  const raw = await readJson<Site>(path.join(CONTENT_DIR, "site.json"));
  return SiteSchema.parse(raw);
}

export async function getNav(): Promise<NavItem[]> {
  const raw = await readJson<NavItem[]>(path.join(CONTENT_DIR, "nav.json"));
  return z.array(NavItemSchema).parse(raw);
}

export async function getSkills(): Promise<SkillGroup[]> {
  const raw = await readJson<SkillGroup[]>(
    path.join(CONTENT_DIR, "skills.json"),
  );
  return z.array(SkillGroupSchema).parse(raw);
}

export async function getExperience(): Promise<Experience[]> {
  const raw = await readJson<Experience[]>(
    path.join(CONTENT_DIR, "experience.json"),
  );
  return z.array(ExperienceSchema).parse(raw);
}

export async function getEducation(): Promise<Education[]> {
  const raw = await readJson<Education[]>(
    path.join(CONTENT_DIR, "education.json"),
  );
  return z.array(EducationSchema).parse(raw);
}

export async function getStats(): Promise<Stat[]> {
  const raw = await readJson<Stat[]>(path.join(CONTENT_DIR, "stats.json"));
  return z.array(StatSchema).parse(raw);
}

export async function getCategories(): Promise<string[]> {
  return ["All", "Full-stack", "Realtime", "Security", "Frontend", "Database"];
}

/* ------------------------------------------------------------------ */
/*  Projects (public reads)                                             */
/* ------------------------------------------------------------------ */

export async function getProjects(): Promise<Project[]> {
  const index = await readJson<string[]>(
    path.join(PROJECTS_DIR, "index.json"),
  );

  const projects: Project[] = [];
  for (const slug of index) {
    const raw = await readJson<unknown>(
      path.join(PROJECTS_DIR, `${slug}.json`),
    );
    projects.push(ProjectSchema.parse(raw));
  }

  return projects;
}

export async function getProject(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}

/* ------------------------------------------------------------------ */
/*  Server Actions — Content mutations (auth required)                  */
/* ------------------------------------------------------------------ */

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export async function createProjectAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<Project>> {
  "use server";

  const authCheck = await requireAuth();
  if (!authCheck.ok) {
    return { ok: false, error: authCheck.error };
  }

  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;
  const featured = raw.featured === "on";

  const projectInput = {
    slug: raw.slug?.trim() ?? "",
    title: raw.title?.trim() ?? "",
    tagline: raw.tagline?.trim() ?? "",
    description: raw.description?.trim() ?? "",
    year: raw.year?.trim() ?? "",
    category: raw.category ?? "Frontend",
    stack: raw.stack ? raw.stack.split(",").map((s) => s.trim()).filter(Boolean) : [],
    highlights: raw.highlights ? raw.highlights.split("\n").map((h) => h.trim()).filter(Boolean) : [],
    challenge: raw.challenge?.trim() ?? "",
    links: {
      live: raw.live?.trim() || undefined,
      source: raw.source?.trim() ?? "",
    },
    visual: raw.visual?.trim() ?? "",
    span: raw.span?.trim() || undefined,
    featured,
  };

  let project: Project;
  try {
    project = ProjectSchema.parse(projectInput);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { ok: false, error: err.issues.map((e) => e.message).join("; ") };
    }
    return { ok: false, error: "Invalid project data" };
  }

  const projectPath = path.join(PROJECTS_DIR, `${project.slug}.json`);
  const indexPath = path.join(PROJECTS_DIR, "index.json");

  try {
    await writeJson(projectPath, project);

    const index = (await readJson<string[]>(indexPath));
    if (!index.includes(project.slug)) {
      index.push(project.slug);
      await writeJson(indexPath, index);
    }

    return { ok: true, data: project };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to write project",
    };
  }
}

export async function updateProjectAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<Project>> {
  "use server";

  const authCheck = await requireAuth();
  if (!authCheck.ok) {
    return { ok: false, error: authCheck.error };
  }

  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;
  const slug = raw.slug?.trim() ?? "";
  const featured = raw.featured === "on";

  const projectInput = {
    slug,
    title: raw.title?.trim() ?? "",
    tagline: raw.tagline?.trim() ?? "",
    description: raw.description?.trim() ?? "",
    year: raw.year?.trim() ?? "",
    category: raw.category ?? "Frontend",
    stack: raw.stack ? raw.stack.split(",").map((s) => s.trim()).filter(Boolean) : [],
    highlights: raw.highlights ? raw.highlights.split("\n").map((h) => h.trim()).filter(Boolean) : [],
    challenge: raw.challenge?.trim() ?? "",
    links: {
      live: raw.live?.trim() || undefined,
      source: raw.source?.trim() ?? "",
    },
    visual: raw.visual?.trim() ?? "",
    span: raw.span?.trim() || undefined,
    featured,
  };

  let project: Project;
  try {
    project = ProjectSchema.parse(projectInput);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { ok: false, error: err.issues.map((e) => e.message).join("; ") };
    }
    return { ok: false, error: "Invalid project data" };
  }

  const projectPath = path.join(PROJECTS_DIR, `${slug}.json`);

  try {
    await writeJson(projectPath, project);
    return { ok: true, data: project };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to update project",
    };
  }
}

export async function deleteProjectAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<void>> {
  "use server";

  const authCheck = await requireAuth();
  if (!authCheck.ok) {
    return { ok: false, error: authCheck.error };
  }

  const slug = formData.get("slug") as string;
  const projectPath = path.join(PROJECTS_DIR, `${slug}.json`);
  const indexPath = path.join(PROJECTS_DIR, "index.json");

  try {
    await fs.unlink(projectPath);

    const index = (await readJson<string[]>(indexPath)).filter((s) => s !== slug);
    await writeJson(indexPath, index);

    return { ok: true, data: undefined };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete project",
    };
  }
}
