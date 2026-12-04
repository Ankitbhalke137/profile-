import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const database = db();
    const [settings] = await database
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.key, "site"));

    return NextResponse.json({ settings: settings?.value || null });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch settings" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const database = db();

    await database
      .insert(siteSettings)
      .values({ key: "site", value: body })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: { value: body, updatedAt: new Date() },
      });

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save settings" },
      { status: 500 },
    );
  }
}
