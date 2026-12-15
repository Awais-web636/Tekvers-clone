import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
import { createSessionToken, hashEmailVerificationToken, sessionCookie } from "@/lib/auth";
import { getAdminEmail, sendMail } from "@/lib/mail";
import { welcomeEmail } from "@/lib/email-templates";

export const runtime = "nodejs";

const schema = z.object({
  token: z.string().min(10, "Invalid verification token.").max(500),
  email: z.string().trim().email().max(254).transform((v) => v.toLowerCase()),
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
    const first = parsed.error.issues[0]?.message || "Invalid verification link.";
    return NextResponse.json({ error: first }, { status: 400 });
  }

  const { token, email } = parsed.data;

  try {
    const users = (await getDb()).collection("users");
    const tokenHash = hashEmailVerificationToken(token);
    const user = await users.findOne<{
      _id: unknown;
      name: string;
      email: string;
      company?: string;
      emailVerified?: boolean;
      emailVerifyTokenHash?: string;
      emailVerifyExpires?: Date;
    }>({ email });

    if (!user) {
      return NextResponse.json({ error: "Invalid or expired verification link." }, { status: 400 });
    }

    if (user.emailVerified === true) {
      // Already verified - just sign them in.
      const session = createSessionToken({ sub: String(user._id), email: user.email });
      const res = NextResponse.json({
        message: "Your email is already verified.",
        user: { id: String(user._id), name: user.name, email: user.email, company: user.company || "" },
      });
      res.cookies.set(sessionCookie.name, session, sessionCookie.options);
      return res;
    }

    const expires = user.emailVerifyExpires ? new Date(user.emailVerifyExpires).getTime() : 0;
    if (!user.emailVerifyTokenHash || user.emailVerifyTokenHash !== tokenHash || !expires || expires < Date.now()) {
      return NextResponse.json({ error: "This verification link is invalid or has expired. Please sign up again to get a new link." }, { status: 400 });
    }

    const now = new Date();
    await users.updateOne(
      { _id: user._id as never },
      {
        $set: { emailVerified: true, updatedAt: now },
        $unset: { emailVerifyTokenHash: "", emailVerifyExpires: "" },
      },
    );

    // Send a welcome email to the user (best-effort).
    const welcome = welcomeEmail({ name: user.name });
    const adminEmail = getAdminEmail();
    const tasks: Promise<unknown>[] = [
      sendMail({ to: user.email, subject: welcome.subject, text: welcome.text, html: welcome.html, replyTo: adminEmail || undefined }),
    ];
    const results = await Promise.allSettled(tasks);
    results.forEach((r) => {
      if (r.status === "rejected") console.error("Post-verification email failed:", r.reason);
    });

    const session = createSessionToken({ sub: String(user._id), email: user.email });
    const res = NextResponse.json({
      message: "Email verified successfully. Welcome to Tekvers!",
      user: { id: String(user._id), name: user.name, email: user.email, company: user.company || "" },
    });
    res.cookies.set(sessionCookie.name, session, sessionCookie.options);
    return res;
  } catch (error) {
    console.error("Email verification failed:", error);
    return NextResponse.json({ error: "We couldn’t verify your email right now. Please try again." }, { status: 503 });
  }
}
