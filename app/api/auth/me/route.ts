import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { sessionCookie, verifySessionToken } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookie.name)?.value;
  const payload = verifySessionToken(token);
  if (!payload) {
    return NextResponse.json({ user: null }, { status: 200 });
  }

  try {
    const users = (await getDb()).collection("users");
    const _id = ObjectId.isValid(payload.sub) ? new ObjectId(payload.sub) : null;
    const user = _id
      ? await users.findOne<{ _id: ObjectId; name: string; email: string; company?: string }>({ _id }, { projection: { name: 1, email: 1, company: 1 } })
      : null;

    if (!user) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    return NextResponse.json({
      user: { id: String(user._id), name: user.name, email: user.email, company: user.company || "" },
    });
  } catch (error) {
    console.error("Auth me failed:", error);
    return NextResponse.json({ user: null }, { status: 200 });
  }
}
