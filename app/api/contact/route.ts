import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
import { getAdminEmail, sendMail } from "@/lib/mail";
import { contactAdminEmail, contactUserEmail } from "@/lib/email-templates";

export const runtime = "nodejs";

const submissionSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(120).nullish().transform((v) => v ?? ""),
  service: z.string().trim().max(120).nullish().transform((v) => v ?? ""),
  website: z.string().trim().max(300).nullish().transform((v) => v ?? ""),
  message: z.string().trim().min(5, "Message must be at least 5 characters.").max(5000),
}).strict();

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const parsed = submissionSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check your details and try again.", fields: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  try {
    await (await getDb()).collection("contact_submissions").insertOne({
      ...parsed.data,
      status: "new",
      createdAt: new Date(),
    });

    // Send notification to admin and confirmation to the person who submitted the form.
    // Email delivery issues are logged but do not fail the submission after it has been saved.
    const adminEmail = getAdminEmail();
    const adminMail = contactAdminEmail(parsed.data);
    const userMail = contactUserEmail({ name: parsed.data.name, service: parsed.data.service, message: parsed.data.message });

    const tasks: Promise<unknown>[] = [];
    if (adminEmail) {
      tasks.push(
        sendMail({
          to: adminEmail,
          subject: adminMail.subject,
          text: adminMail.text,
          html: adminMail.html,
          replyTo: parsed.data.email,
        }),
      );
    }
    tasks.push(
      sendMail({
        to: parsed.data.email,
        subject: userMail.subject,
        text: userMail.text,
        html: userMail.html,
        replyTo: adminEmail || undefined,
      }),
    );

    const results = await Promise.allSettled(tasks);
    const emailFailures = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
    emailFailures.forEach((r) => {
      console.error("Contact email delivery failed:", r.reason);
    });

    if (emailFailures.length > 0 && emailFailures.length === results.length) {
      // Submission was saved, but no emails were delivered.
      return NextResponse.json(
        {
          message:
            "Thanks for reaching out. Your request was received, but we couldn’t send the confirmation email right now. We’ll still follow up shortly.",
        },
        { status: 201 },
      );
    }

    return NextResponse.json({ message: "Thanks for reaching out. We’ll be in touch soon." }, { status: 201 });
  } catch (error) {
    console.error("Failed to save contact submission to MongoDB:", error);
    return NextResponse.json(
      { error: "We couldn’t save your request right now. Please try again shortly." },
      { status: 503 },
    );
  }
}
