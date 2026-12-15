import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
import { createEmailVerificationToken, hashPassword } from "@/lib/auth";
import { getAdminEmail, sendMail } from "@/lib/mail";
import { signupAdminEmail, verifyEmailEmail } from "@/lib/email-templates";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(120),
  email: z.string().trim().email("Enter a valid email address.").max(254).transform((v) => v.toLowerCase()),
  company: z.string().trim().max(120).optional().default(""),
  password: z.string().min(8, "Password must be at least 8 characters.").max(128),
}).strict();

function getAppUrl(request: Request) {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
  const origin = request.headers.get("origin");
  if (origin) return origin.replace(/\/$/, "");
  const url = new URL(request.url);
  return `${url.protocol}//${url.host}`;
}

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
    return NextResponse.json({ error: first, fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  const { name, email, company, password } = parsed.data;

  try {
    const users = (await getDb()).collection("users");
    const existing = await users.findOne({ email });
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const now = new Date();
    const { raw, hash } = createEmailVerificationToken();
    const verifyExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    const doc = {
      name,
      email,
      company,
      passwordHash: hashPassword(password),
      emailVerified: false,
      emailVerifyTokenHash: hash,
      emailVerifyExpires: verifyExpires,
      createdAt: now,
      updatedAt: now,
    };
    await users.insertOne(doc);

    const verifyUrl = `${getAppUrl(request)}/verify-email?token=${encodeURIComponent(raw)}&email=${encodeURIComponent(email)}`;

    if (process.env.NODE_ENV !== "production") {
      console.log("[auth] Verification link for", email, ":", verifyUrl);
    }

    // Send verification email to the user (required) and a notification to admin (best-effort).
    const verifyMail = verifyEmailEmail({ name, verifyUrl });
    const adminMail = signupAdminEmail({ name, email, company });
    const adminEmail = getAdminEmail();

    try {
      await sendMail({
        to: email,
        subject: verifyMail.subject,
        text: verifyMail.text,
        html: verifyMail.html,
      });
    } catch (mailError) {
      console.error("Signup verification email delivery failed:", mailError);
      // If we couldn't send the verification email, remove the unverified account so the user can retry.
      await users.deleteOne({ email, emailVerified: false });
      return NextResponse.json(
        { error: "We couldn’t send the verification email. Please check the email address and try again, or contact support." },
        { status: 503 },
      );
    }

    // Admin notification is best-effort and should not block signup.
    if (adminEmail) {
      void sendMail({
        to: adminEmail,
        subject: adminMail.subject,
        text: adminMail.text,
        html: adminMail.html,
        replyTo: email,
      }).catch((err) => console.error("Signup admin notification email failed:", err));
    }

    return NextResponse.json(
      {
        message: "Account created. Please check your email to verify your account before signing in.",
        requiresVerification: true,
        email,
      },
      { status: 201 },
    );
  } catch (error) {
    if ((error as { code?: number }).code === 11000) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }
    console.error("Signup failed:", error);
    return NextResponse.json({ error: "We couldn’t create your account right now. Please try again." }, { status: 503 });
  }
}
