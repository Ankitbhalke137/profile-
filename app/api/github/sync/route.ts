import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { projects, githubSyncLog } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { createGitHubSyncLogAction } from "@/lib/db/mutations";
import { cookies } from "next/headers";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const revalidate = 0;

async function requireAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("better-auth.session");
  if (!sessionCookie) return false;
  try {
    const session = await auth.api.getSession({
      headers: { cookie: cookieStore.toString() },
    });
    return !!session;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  const isAuthed = await requireAuth();
  if (!isAuthed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const githubToken = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "ankitbhalke-portfolio-sync",
  };
  if (githubToken) {
    headers.Authorization = `Bearer ${githubToken}`;
  }

  try {
    const reposResponse = await fetch(
      "https://api.github.com/users/Ankitbhalke137/repos?per_page=100&sort=updated",
      { headers },
    );

    if (!reposResponse.ok) {
      await createGitHubSyncLogAction(0, 0, "failed");
      return NextResponse.json(
        { error: "Failed to fetch GitHub repos" },
        { status: 502 },
      );
    }

    const repos = await reposResponse.json();

    let inserted = 0;
    let found = repos.length;

    const database = db();

    for (const repo of repos) {
      if (repo.fork) continue;

      const slug = repo.name.toLowerCase().replace(/[^a-z0-9-]/g, "-");
      const stack: string[] = [];
      if (repo.language) stack.push(repo.language);
      if (repo.topics) stack.push(...repo.topics);

      const [existing] = await database
        .select()
        .from(projects)
        .where(eq(projects.slug, slug));

      if (!existing) {
        await database.insert(projects).values({
          slug,
          title: repo.name,
          tagline: repo.description || "A project built by Ankit Bhalke",
          description:
            repo.description ||
            `Repository: ${repo.full_name}. ${repo.stargazers_count} stars, ${repo.forks_count} forks.`,
          year: new Date(repo.updated_at).getFullYear().toString(),
          category: "Full-stack",
          stack: stack.length > 0 ? stack : ["JavaScript"],
          highlights: [
            `${repo.stargazers_count} stars on GitHub`,
            `${repo.forks_count} forks`,
            `Last updated: ${new Date(repo.updated_at).toLocaleDateString()}`,
          ],
          challenge: "Built and deployed as a personal project",
          liveUrl: repo.homepage || null,
          sourceUrl: repo.html_url,
          visual: null,
          span: null,
          featured: false,
        });
        inserted++;
      }
    }

    await createGitHubSyncLogAction(found, inserted, "success");

    return NextResponse.json({
      success: true,
      reposFound: found,
      reposInserted: inserted,
    });
  } catch (err) {
    await createGitHubSyncLogAction(0, 0, "error");
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Sync failed" },
      { status: 500 },
    );
  }
}
