"use server";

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
import { eq } from "drizzle-orm";
import { z } from "zod";

/* ------------------------------------------------------------------ */
/*  Result type                                                         */
/* ------------------------------------------------------------------ */

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

/* ------------------------------------------------------------------ */
/*  Project Schemas                                                   */
/* ------------------------------------------------------------------ */

const ProjectSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  title: z.string().min(1).max(200),
  tagline: z.string().min(1).max(300),
  description: z.string().min(1),
  year: z.string().min(4).max(4),
  category: z.string().min(1),
  stack: z.array(z.string()).min(1),
  highlights: z.array(z.string()).min(1),
  challenge: z.string().min(1),
  liveUrl: z.string().url().optional().nullable(),
  sourceUrl: z.string().url(),
  visual: z.string().optional().nullable(),
  span: z.string().optional().nullable(),
  featured: z.boolean().optional().default(false),
});

/* ------------------------------------------------------------------ */
/*  Project Mutations                                                 */
/* ------------------------------------------------------------------ */

export async function createProjectAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<{ id: number; slug: string }>> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;
  const featured = raw.featured === "on";
  const imageId = raw.imageId ? parseInt(raw.imageId, 10) : null;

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
    liveUrl: raw.liveUrl?.trim() || null,
    sourceUrl: raw.sourceUrl?.trim() ?? "",
    visual: raw.visual?.trim() || null,
    span: raw.span?.trim() || null,
    featured,
  };

  let parsed;
  try {
    parsed = ProjectSchema.parse(projectInput);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { ok: false, error: err.issues.map((e) => e.message).join("; ") };
    }
    return { ok: false, error: "Invalid project data" };
  }

  try {
    const database = db();
    const [inserted] = await database
      .insert(projects)
      .values({
        slug: parsed.slug,
        title: parsed.title,
        tagline: parsed.tagline,
        description: parsed.description,
        year: parsed.year,
        category: parsed.category,
        stack: parsed.stack,
        highlights: parsed.highlights,
        challenge: parsed.challenge,
        liveUrl: parsed.liveUrl,
        sourceUrl: parsed.sourceUrl,
        visual: parsed.visual,
        span: parsed.span,
        featured: parsed.featured,
      })
      .returning({ id: projects.id, slug: projects.slug });

    if (imageId) {
      await database
        .update(images)
        .set({ projectId: inserted.id })
        .where(eq(images.id, imageId));
    }

    return { ok: true, data: { id: inserted.id, slug: inserted.slug } };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to create project",
    };
  }
}

export async function updateProjectAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<{ id: number; slug: string }>> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;
  const id = parseInt(raw.id ?? "0", 10);
  const featured = raw.featured === "on";
  const imageId = raw.imageId ? parseInt(raw.imageId, 10) : null;

  if (!id) {
    return { ok: false, error: "Project ID is required" };
  }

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
    liveUrl: raw.liveUrl?.trim() || null,
    sourceUrl: raw.sourceUrl?.trim() ?? "",
    visual: raw.visual?.trim() || null,
    span: raw.span?.trim() || null,
    featured,
  };

  let parsed;
  try {
    parsed = ProjectSchema.parse(projectInput);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { ok: false, error: err.issues.map((e) => e.message).join("; ") };
    }
    return { ok: false, error: "Invalid project data" };
  }

  try {
    const database = db();
    await database
      .update(projects)
      .set({
        slug: parsed.slug,
        title: parsed.title,
        tagline: parsed.tagline,
        description: parsed.description,
        year: parsed.year,
        category: parsed.category,
        stack: parsed.stack,
        highlights: parsed.highlights,
        challenge: parsed.challenge,
        liveUrl: parsed.liveUrl,
        sourceUrl: parsed.sourceUrl,
        visual: parsed.visual,
        span: parsed.span,
        featured: parsed.featured,
      })
      .where(eq(projects.id, id));

    if (imageId) {
      await database
        .update(images)
        .set({ projectId: id })
        .where(eq(images.id, imageId));
    }

    return { ok: true, data: { id, slug: parsed.slug } };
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
  const id = parseInt(formData.get("id") as string, 10);

  if (!id) {
    return { ok: false, error: "Project ID is required" };
  }

  try {
    const database = db();
    await database.delete(projects).where(eq(projects.id, id));
    return { ok: true, data: undefined };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete project",
    };
  }
}

/* ------------------------------------------------------------------ */
/*  Image Upload                                                      */
/* ------------------------------------------------------------------ */

export async function uploadImageAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<{ id: number; dataUrl: string }>> {
  const file = formData.get("file") as File;
  const altText = formData.get("altText") as string;

  if (!file) {
    return { ok: false, error: "No file provided" };
  }

  const MAX_SIZE = 5 * 1024 * 1024; // 5MB
  if (file.size > MAX_SIZE) {
    return { ok: false, error: "File too large (max 5MB)" };
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const base64 = buffer.toString("base64");

  try {
    const database = db();
    const [inserted] = await database
      .insert(images)
      .values({
        filename: file.name,
        mimeType: file.type,
        size: file.size,
        data: base64,
        altText: altText || null,
        projectId: null,
      })
      .returning({ id: images.id });

    const dataUrl = `data:${file.type};base64,${base64}`;

    return { ok: true, data: { id: inserted.id, dataUrl } };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to upload image",
    };
  }
}

/* ------------------------------------------------------------------ */
/*  Site Settings                                                     */
/* ------------------------------------------------------------------ */

export async function updateSiteSettingsAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<void>> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;

  try {
    const database = db();
    await database
      .insert(siteSettings)
      .values({
        key: "site",
        value: {
          name: raw.name ?? "",
          role: raw.role ?? "",
          email: raw.email ?? "",
          location: raw.location ?? "",
          github: raw.github ?? "",
          linkedin: raw.linkedin ?? "",
          instagram: raw.instagram ?? "",
          siteUrl: raw.siteUrl ?? "",
        },
      })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: {
          value: {
            name: raw.name ?? "",
            role: raw.role ?? "",
            email: raw.email ?? "",
            location: raw.location ?? "",
            github: raw.github ?? "",
            linkedin: raw.linkedin ?? "",
            instagram: raw.instagram ?? "",
            siteUrl: raw.siteUrl ?? "",
          },
          updatedAt: new Date(),
        },
      });

    return { ok: true, data: undefined };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to update settings",
    };
  }
}

/* ------------------------------------------------------------------ */
/*  Skills                                                            */
/* ------------------------------------------------------------------ */

export async function upsertSkillGroupAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<void>> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;
  const id = raw.id ? parseInt(raw.id, 10) : null;

  try {
    const database = db();
    if (id) {
      await database
        .update(skillGroups)
        .set({
          title: raw.title ?? "",
          icon: raw.icon ?? "",
          skills: raw.skills ? raw.skills.split(",").map((s) => s.trim()).filter(Boolean) : [],
          order: parseInt(raw.order ?? "0", 10),
        })
        .where(eq(skillGroups.id, id));
    } else {
      await database.insert(skillGroups).values({
        title: raw.title ?? "",
        icon: raw.icon ?? "",
        skills: raw.skills ? raw.skills.split(",").map((s) => s.trim()).filter(Boolean) : [],
        order: parseInt(raw.order ?? "0", 10),
      });
    }
    return { ok: true, data: undefined };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to save skill group",
    };
  }
}

export async function deleteSkillGroupAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<void>> {
  const id = parseInt(formData.get("id") as string, 10);
  try {
    const database = db();
    await database.delete(skillGroups).where(eq(skillGroups.id, id));
    return { ok: true, data: undefined };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete skill group",
    };
  }
}

/* ------------------------------------------------------------------ */
/*  Experience                                                        */
/* ------------------------------------------------------------------ */

export async function upsertExperienceAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<void>> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;
  const id = raw.id ? parseInt(raw.id, 10) : null;

  try {
    const database = db();
    if (id) {
      await database
        .update(experience)
        .set({
          role: raw.role ?? "",
          company: raw.company ?? "",
          location: raw.location ?? "",
          period: raw.period ?? "",
          summary: raw.summary ?? "",
          points: raw.points ? raw.points.split("\n").map((p) => p.trim()).filter(Boolean) : [],
          order: parseInt(raw.order ?? "0", 10),
        })
        .where(eq(experience.id, id));
    } else {
      await database.insert(experience).values({
        role: raw.role ?? "",
        company: raw.company ?? "",
        location: raw.location ?? "",
        period: raw.period ?? "",
        summary: raw.summary ?? "",
        points: raw.points ? raw.points.split("\n").map((p) => p.trim()).filter(Boolean) : [],
        order: parseInt(raw.order ?? "0", 10),
      });
    }
    return { ok: true, data: undefined };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to save experience",
    };
  }
}

export async function deleteExperienceAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<void>> {
  const id = parseInt(formData.get("id") as string, 10);
  try {
    const database = db();
    await database.delete(experience).where(eq(experience.id, id));
    return { ok: true, data: undefined };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete experience",
    };
  }
}

/* ------------------------------------------------------------------ */
/*  Education                                                         */
/* ------------------------------------------------------------------ */

export async function upsertEducationAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<void>> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;
  const id = raw.id ? parseInt(raw.id, 10) : null;

  try {
    const database = db();
    if (id) {
      await database
        .update(education)
        .set({
          school: raw.school ?? "",
          degree: raw.degree ?? "",
          period: raw.period ?? "",
          location: raw.location ?? "",
          detail: raw.detail ?? "",
          order: parseInt(raw.order ?? "0", 10),
        })
        .where(eq(education.id, id));
    } else {
      await database.insert(education).values({
        school: raw.school ?? "",
        degree: raw.degree ?? "",
        period: raw.period ?? "",
        location: raw.location ?? "",
        detail: raw.detail ?? "",
        order: parseInt(raw.order ?? "0", 10),
      });
    }
    return { ok: true, data: undefined };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to save education",
    };
  }
}

export async function deleteEducationAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<void>> {
  const id = parseInt(formData.get("id") as string, 10);
  try {
    const database = db();
    await database.delete(education).where(eq(education.id, id));
    return { ok: true, data: undefined };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete education",
    };
  }
}

/* ------------------------------------------------------------------ */
/*  LinkedIn Posts                                                    */
/* ------------------------------------------------------------------ */

export async function createLinkedInPostAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<void>> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;

  try {
    const database = db();
    await database.insert(linkedinPosts).values({
      title: raw.title ?? "",
      content: raw.content ?? "",
      linkedinUrl: raw.linkedinUrl || null,
      postedAt: new Date(raw.postedAt ?? new Date().toISOString()),
    });
    return { ok: true, data: undefined };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to create post",
    };
  }
}

export async function deleteLinkedInPostAction(
  prevState: unknown,
  formData: FormData,
): Promise<ActionResult<void>> {
  const id = parseInt(formData.get("id") as string, 10);
  try {
    const database = db();
    await database.delete(linkedinPosts).where(eq(linkedinPosts.id, id));
    return { ok: true, data: undefined };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete post",
    };
  }
}

/* ------------------------------------------------------------------ */
/*  GitHub Sync Log                                                   */
/* ------------------------------------------------------------------ */

export async function createGitHubSyncLogAction(
  reposFound: number,
  reposInserted: number,
  status: string,
): Promise<void> {
  const database = db();
  await database.insert(githubSyncLog).values({
    reposFound,
    reposInserted,
    status,
  });
}
