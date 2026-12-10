import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
import { createPasswordResetToken } from "@/lib/auth";

export const runtime = "nodejs";

const schema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(254).transform((v) => v.toLowerCase()),
}).strict();

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const { email } = parsed.data;
  const genericMessage = "If an account exists for that email, we’ve generated a password reset link.";

  try {
    const db = await getDb();
    const users = db.collection("users");
    const resets = db.collection("password_resets");

    const user = await users.findOne<{ _id: unknown; email: string }>({ email }, { projection: { _id: 1, email: 1 } });

    // Always respond generically to avoid account enumeration.
    if (!user) {
      return NextResponse.json({ message: genericMessage });
    }

    const { raw, hash } = createPasswordResetToken();
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 60 * 60 * 1000); // 1 hour

    // Invalidate previous unused tokens for this user.
    await resets.updateMany({ userId: String(user._id), usedAt: { $exists: false } }, { $set: { usedAt: now, invalidatedAt: now } });

    await resets.insertOne({
      userId: String(user._id),
      email: user.email,
      tokenHash: hash,
      createdAt: now,
      expiresAt,
    });

    // Build a reset URL. In production this should be emailed.
    // We return it in the response so the flow is fully functional in this environment
    // (no mail transport configured). The UI shows it as a dev-friendly fallback.
    const origin = request.headers.get("origin") || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const resetUrl = `${origin}/reset-password?token=${raw}`;

    // Attempt to log for server-side visibility (no email provider wired).
    console.info(`[password-reset] Reset link for ${email}: ${resetUrl}`);

    const isProd = process.env.NODE_ENV === "production";
    return NextResponse.json({
      message: genericMessage,
      // Only expose the link outside production so the feature is usable without email setup.
      ...(isProd ? {} : { resetUrl }),
    });
  } catch (error) {
    console.error("Forgot password failed:", error);
    return NextResponse.json({ error: "We couldn’t process your request right now. Please try again." }, { status: 503 });
  }
}
