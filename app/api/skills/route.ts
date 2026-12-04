import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { skillGroups } from "@/lib/db/schema";
import { eq, asc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const database = db();
    const skills = await database
      .select()
      .from(skillGroups)
      .orderBy(asc(skillGroups.order));

    return NextResponse.json({ skills });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch skills" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const database = db();

    await database.insert(skillGroups).values(body);

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create skill group" },
      { status: 500 },
    );
  }
}
