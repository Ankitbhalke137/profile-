import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { skillGroups } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const idNum = parseInt(id, 10);
    const body = await req.json();
    const database = db();

    await database.update(skillGroups).set(body).where(eq(skillGroups.id, idNum));

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update skill group" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const idNum = parseInt(id, 10);
    const database = db();
    await database.delete(skillGroups).where(eq(skillGroups.id, idNum));

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete skill group" },
      { status: 500 },
    );
  }
}
