import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
import { createSessionToken, hashPassword, sessionCookie } from "@/lib/auth";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(120),
  email: z.string().trim().email("Enter a valid email address.").max(254).transform((v) => v.toLowerCase()),
  company: z.string().trim().max(120).optional().default(""),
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
    const doc = {
      name,
      email,
      company,
      passwordHash: hashPassword(password),
      createdAt: now,
      updatedAt: now,
    };
    const result = await users.insertOne(doc);

    const token = createSessionToken({ sub: String(result.insertedId), email });
    const res = NextResponse.json(
      { user: { id: String(result.insertedId), name, email, company } },
      { status: 201 },
    );
    res.cookies.set(sessionCookie.name, token, sessionCookie.options);
    return res;
  } catch (error) {
    if ((error as { code?: number }).code === 11000) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }
    console.error("Signup failed:", error);
    return NextResponse.json({ error: "We couldn’t create your account right now. Please try again." }, { status: 503 });
  }
}
