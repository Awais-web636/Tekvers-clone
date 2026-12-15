import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
import { createSessionToken, sessionCookie, verifyPassword } from "@/lib/auth";

export const runtime = "nodejs";

const schema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(254).transform((v) => v.toLowerCase()),
  password: z.string().min(1, "Password is required.").max(128),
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

  const { email, password } = parsed.data;

  try {
    const users = (await getDb()).collection("users");
    const user = await users.findOne<{
      _id: unknown;
      name: string;
      email: string;
      company?: string;
      passwordHash: string;
      emailVerified?: boolean;
    }>({ email });

    if (!user || !user.passwordHash || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    // Require email verification for accounts that have a verification flag.
    // (Legacy accounts created before verification was added may not have this field.)
    if (user.emailVerified === false) {
      return NextResponse.json(
        { error: "Please verify your email address before signing in. Check your inbox for the verification link." },
        { status: 403 },
      );
    }

    const token = createSessionToken({ sub: String(user._id), email: user.email });
    const res = NextResponse.json({
      user: { id: String(user._id), name: user.name, email: user.email, company: user.company || "" },
    });
    res.cookies.set(sessionCookie.name, token, sessionCookie.options);
    return res;
  } catch (error) {
    console.error("Login failed:", error);
    return NextResponse.json({ error: "We couldn’t sign you in right now. Please try again." }, { status: 503 });
  }
}
