"use server";

import { getAdminSession } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  const email = await getAdminSession();
  return NextResponse.json({ authenticated: !!email, email });
}
