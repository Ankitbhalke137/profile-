"use server";

import { verifyAdmin, setAdminSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!verifyAdmin(email, password)) {
      return Response.json({ error: "Invalid email or password" }, { status: 401 });
    }

    await setAdminSession();

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
}
