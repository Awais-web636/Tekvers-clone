import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Deployment check: reports config + DB connectivity without exposing any secret values. */
export async function GET() {
  const env = { MONGODB_URI: Boolean(process.env.MONGODB_URI), MONGODB_DB: Boolean(process.env.MONGODB_DB) /* optional */ };
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return NextResponse.json({ ok: true, env });
  } catch (error) {
    const name = (error as { name?: string }).name ?? "Error";
    const hint =
      !env.MONGODB_URI ? "Set MONGODB_URI (mongodb+srv://user:pass@host/tekvers) in Vercel Environment Variables, then redeploy."
      : name === "MongoServerSelectionError" ? "Atlas is unreachable: allow 0.0.0.0/0 under Atlas > Network Access."
      : name === "MongoServerError" ? "Authentication or permission problem: check the Atlas database user and password."
      : "See Vercel function logs for details.";
    return NextResponse.json({ ok: false, env, error: name, hint }, { status: 503 });
  }
}
