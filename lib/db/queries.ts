import { db } from "@/lib/db";
import {
  projects,
  skillGroups,
  experience,
  education,
  stats,
  navLinks,
  siteSettings,
  images,
  linkedinPosts,
  githubSyncLog,
} from "@/lib/db/schema";
import { eq, desc, asc } from "drizzle-orm";

/* ------------------------------------------------------------------ */
/*  Safe query helper                                                 */
/* ------------------------------------------------------------------ */

async function safeQuery<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

/* ------------------------------------------------------------------ */
/*  Site                                                              */
/* ------------------------------------------------------------------ */

export async function getSite(): Promise<{
  name: string;
  role: string;
  email: string;
  location: string;
  github: string;
  linkedin: string;
  instagram: string;
  siteUrl: string;
} | null> {
  return safeQuery(async () => {
    const database = db();
    const rows = await database
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.key, "site"));

    if (rows.length === 0) {
      return null;
    }

    return rows[0].value as {
      name: string;
      role: string;
      email: string;
      location: string;
      github: string;
      linkedin: string;
      instagram: string;
      siteUrl: string;
    };
  }, null);
}

/* ------------------------------------------------------------------ */
/*  Nav                                                               */
/* ------------------------------------------------------------------ */

export async function getNav(): Promise<Array<{
  id: number;
  label: string;
  href: string;
  order: number;
}>> {
  return safeQuery(async () => {
    const database = db();
    return database
      .select()
      .from(navLinks)
      .orderBy(asc(navLinks.order));
  }, []);
}

/* ------------------------------------------------------------------ */
/*  Skills                                                            */
/* ------------------------------------------------------------------ */

export async function getSkills(): Promise<Array<{
  id: number;
  title: string;
  icon: string;
  skills: string[];
  order: number;
}>> {
  return safeQuery(async () => {
    const database = db();
    return database
      .select()
      .from(skillGroups)
      .orderBy(asc(skillGroups.order));
  }, []);
}

/* ------------------------------------------------------------------ */
/*  Experience                                                        */
/* ------------------------------------------------------------------ */

export async function getExperience(): Promise<Array<{
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  points: string[];
  order: number;
}>> {
  return safeQuery(async () => {
    const database = db();
    return database
      .select()
      .from(experience)
      .orderBy(asc(experience.order));
  }, []);
}

/* ------------------------------------------------------------------ */
/*  Education                                                         */
/* ------------------------------------------------------------------ */

export async function getEducation(): Promise<Array<{
  id: number;
  school: string;
  degree: string;
  period: string;
  location: string;
  detail: string;
  order: number;
}>> {
  return safeQuery(async () => {
    const database = db();
    return database
      .select()
      .from(education)
      .orderBy(asc(education.order));
  }, []);
}

/* ------------------------------------------------------------------ */
/*  Stats                                                             */
/* ------------------------------------------------------------------ */

export async function getStats(): Promise<Array<{
  id: number;
  value: string;
  label: string;
  order: number;
}>> {
  return safeQuery(async () => {
    const database = db();
    return database
      .select()
      .from(stats)
      .orderBy(asc(stats.order));
  }, []);
}

/* ------------------------------------------------------------------ */
/*  Projects                                                          */
/* ------------------------------------------------------------------ */

export interface ProjectWithImages {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  year: string;
  category: string;
  stack: string[];
  highlights: string[];
  challenge: string;
  liveUrl: string | null;
  sourceUrl: string;
  visual: string | null;
  span: string | null;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
  images: Array<{
    id: number;
    filename: string;
    mimeType: string;
    size: number;
    altText: string | null;
    dataUrl: string;
    projectId: number | null;
    uploadedAt: Date;
  }>;
}

export async function getProjects(): Promise<ProjectWithImages[]> {
  return safeQuery(async () => {
    const database = db();
    const allProjects = await database
      .select()
      .from(projects)
      .orderBy(desc(projects.featured), asc(projects.id));

    const result: ProjectWithImages[] = [];

    for (const p of allProjects) {
      const projImages = await database
        .select()
        .from(images)
        .where(eq(images.projectId, p.id))
        .orderBy(asc(images.uploadedAt));

      result.push({
        id: p.id,
        slug: p.slug,
        title: p.title,
        tagline: p.tagline,
        description: p.description,
        year: p.year,
        category: p.category,
        stack: p.stack as string[],
        highlights: p.highlights as string[],
        challenge: p.challenge,
        liveUrl: p.liveUrl,
        sourceUrl: p.sourceUrl,
        visual: p.visual,
        span: p.span,
        featured: p.featured,
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
        images: projImages.map((img) => ({
          id: img.id,
          filename: img.filename,
          mimeType: img.mimeType,
          size: img.size,
          altText: img.altText,
          dataUrl: `data:${img.mimeType};base64,${img.data}`,
          projectId: img.projectId,
          uploadedAt: img.uploadedAt,
        })),
      });
    }

    return result;
  }, []);
}

export async function getProject(
  slug: string,
): Promise<ProjectWithImages | null> {
  return safeQuery(async () => {
    const database = db();
    const [project] = await database
      .select()
      .from(projects)
      .where(eq(projects.slug, slug));

    if (!project) {
      return null;
    }

    const projImages = await database
      .select()
      .from(images)
      .where(eq(images.projectId, project.id))
      .orderBy(asc(images.uploadedAt));

    return {
      id: project.id,
      slug: project.slug,
      title: project.title,
      tagline: project.tagline,
      description: project.description,
      year: project.year,
      category: project.category,
      stack: project.stack as string[],
      highlights: project.highlights as string[],
      challenge: project.challenge,
      liveUrl: project.liveUrl,
      sourceUrl: project.sourceUrl,
      visual: project.visual,
      span: project.span,
      featured: project.featured,
      createdAt: project.createdAt,
      updatedAt: project.updatedAt,
      images: projImages.map((img) => ({
        id: img.id,
        filename: img.filename,
        mimeType: img.mimeType,
        size: img.size,
        altText: img.altText,
        dataUrl: `data:${img.mimeType};base64,${img.data}`,
        projectId: img.projectId,
        uploadedAt: img.uploadedAt,
      })),
    };
  }, null);
}

/* ------------------------------------------------------------------ */
/*  LinkedIn Posts                                                    */
/* ------------------------------------------------------------------ */

export async function getLinkedInPosts(): Promise<Array<{
  id: number;
  title: string;
  content: string;
  linkedinUrl: string | null;
  postedAt: Date;
  createdAt: Date;
}>> {
  return safeQuery(async () => {
    const database = db();
    return database
      .select()
      .from(linkedinPosts)
      .orderBy(linkedinPosts.postedAt)
      .then((rows) => rows.reverse());
  }, []);
}

/* ------------------------------------------------------------------ */
/*  GitHub Sync Log                                                   */
/* ------------------------------------------------------------------ */

export async function getGitHubSyncLog(): Promise<Array<{
  id: number;
  syncedAt: Date;
  reposFound: number;
  reposInserted: number;
  status: string;
}>> {
  return safeQuery(async () => {
    const database = db();
    return database
      .select()
      .from(githubSyncLog)
      .orderBy(desc(githubSyncLog.syncedAt))
      .limit(10);
  }, []);
}
