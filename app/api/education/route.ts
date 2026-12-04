import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { education } from "@/lib/db/schema";
import { eq, asc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const database = db();
    const edu = await database
      .select()
      .from(education)
      .orderBy(asc(education.order));

    return NextResponse.json({ education: edu });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch education" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const database = db();

    await database.insert(education).values(body);

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create education" },
      { status: 500 },
    );
  }
}
