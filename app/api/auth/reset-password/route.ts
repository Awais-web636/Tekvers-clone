import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
import { hashPassword, hashResetToken } from "@/lib/auth";

export const runtime = "nodejs";

const schema = z.object({
  token: z.string().min(10, "Invalid reset token.").max(500),
  password: z.string().min(8, "Password must be at least 8 characters.").max(128),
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
    const first = parsed.error.issues[0]?.message || "Please check your details and try again.";
    return NextResponse.json({ error: first }, { status: 400 });
  }

  const { token, password } = parsed.data;

  try {
    const db = await getDb();
    const users = db.collection("users");
    const resets = db.collection("password_resets");

    const tokenHash = hashResetToken(token);
    const now = new Date();
    const resetDoc = await resets.findOne<{ _id: unknown; userId: string; expiresAt: Date; usedAt?: Date }>(
      { tokenHash, usedAt: { $exists: false }, expiresAt: { $gt: now } },
    );

    if (!resetDoc) {
      return NextResponse.json({ error: "This reset link is invalid or has expired. Please request a new one." }, { status: 400 });
    }

    const { ObjectId } = await import("mongodb");
    const userId = ObjectId.isValid(resetDoc.userId) ? new ObjectId(resetDoc.userId) : null;
    if (!userId) {
      return NextResponse.json({ error: "This reset link is invalid. Please request a new one." }, { status: 400 });
    }

    await users.updateOne(
      { _id: userId },
      { $set: { passwordHash: hashPassword(password), updatedAt: now } },
    );

    await resets.updateOne({ _id: resetDoc._id as never }, { $set: { usedAt: now } });
    // Invalidate any other outstanding tokens for this user.
    await resets.updateMany({ userId: resetDoc.userId, usedAt: { $exists: false } }, { $set: { usedAt: now, invalidatedAt: now } });

    return NextResponse.json({ message: "Your password has been reset. You can now sign in." });
  } catch (error) {
    console.error("Reset password failed:", error);
    return NextResponse.json({ error: "We couldn’t reset your password right now. Please try again." }, { status: 503 });
  }
}
