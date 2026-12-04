import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { eq, desc, asc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const database = db();
    const allProjects = await database
      .select()
      .from(projects)
      .orderBy(desc(projects.featured), asc(projects.id));

    return NextResponse.json({ projects: allProjects });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch projects" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const database = db();

    const [inserted] = await database
      .insert(projects)
      .values(body)
      .returning({ id: projects.id, slug: projects.slug });

    return NextResponse.json({ success: true, data: inserted });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create project" },
      { status: 500 },
    );
  }
}
