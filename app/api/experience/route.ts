import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { experience } from "@/lib/db/schema";
import { eq, asc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const database = db();
    const exp = await database
      .select()
      .from(experience)
      .orderBy(asc(experience.order));

    return NextResponse.json({ experience: exp });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch experience" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const database = db();

    await database.insert(experience).values(body);

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create experience" },
      { status: 500 },
    );
  }
}
