import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { linkedinPosts } from "@/lib/db/schema";
import { cookies } from "next/headers";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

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

  try {
    const body = await req.json();
    const { title, content, linkedinUrl, postedAt } = body;

    if (!title || !content) {
      return NextResponse.json(
        { error: "title and content are required" },
        { status: 400 },
      );
    }

    const database = db();
    await database.insert(linkedinPosts).values({
      title,
      content,
      linkedinUrl: linkedinUrl || null,
      postedAt: postedAt ? new Date(postedAt) : new Date(),
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to process" },
      { status: 500 },
    );
  }
}

export async function GET() {
  const isAuthed = await requireAuth();
  if (!isAuthed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const database = db();
    const posts = await database
      .select()
      .from(linkedinPosts)
      .orderBy(linkedinPosts.postedAt)
      .then((rows) => rows.reverse());

    return NextResponse.json({ posts });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch" },
      { status: 500 },
    );
  }
}
