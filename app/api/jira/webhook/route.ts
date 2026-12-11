import { NextResponse, after } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { getDb } from "@/lib/mongodb";
import { addComment, addLabels, adfToText, setPriority } from "@/lib/jira";
import { triageIssue } from "@/lib/ai-triage";
import { applyUiChange } from "@/lib/ai-ui-change";

export const runtime = "nodejs";

const TRIAGED = "ai-triaged"; // set after normal AI triage
const UI_TRIGGER = "ui-change"; // add this label (or start the title with "UI:") to request a website change
const UI_DONE = "ai-ui-done"; // set after a PR was opened
const UI_FAILED = "ai-ui-failed"; // set when the automation could not produce a change

function authorized(request: Request) {
  const given = Buffer.from(new URL(request.url).searchParams.get("secret") ?? "");
  const expected = Buffer.from(process.env.JIRA_WEBHOOK_SECRET ?? "");
  return expected.length > 0 && given.length === expected.length && timingSafeEqual(given, expected);
}

async function runTriage(key: string, summary: string, description: string) {
  const log = (await getDb()).collection("jira_automation");
  try {
    const t = await triageIssue({ key, summary, description });
    await addComment(
      key,
      `🤖 AI triage\n\nType: ${t.type} · Suggested priority: ${t.priority}\n\n${t.summary}\n\nSuggested next steps:\n${t.nextSteps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
    );
    await addLabels(key, [TRIAGED, ...t.labels]);
    await setPriority(key, t.priority).catch((e) => console.warn("Priority not set:", e.message));
    await log.insertOne({ key, kind: "triage", status: "ok", triage: t, createdAt: new Date() });
  } catch (error) {
    console.error("Jira AI triage failed:", error);
    await log.insertOne({ key, kind: "triage", status: "error", error: String(error), createdAt: new Date() });
  }
}

async function runUiChange(key: string, summary: string, description: string) {
  const log = (await getDb()).collection("jira_automation");
  try {
    const r = await applyUiChange({ key, summary, description });
    await addComment(key, `🤖 UI change prepared: ${r.summary}\n\nPull request: ${r.url}\n\nReview the preview, then merge to publish.`);
    await addLabels(key, [UI_DONE]);
    await log.insertOne({ key, kind: "ui-change", status: "ok", ...r, createdAt: new Date() });
  } catch (error) {
    console.error("Jira UI change failed:", error);
    await addComment(key, `🤖 I couldn't apply this UI change automatically.\n\nReason: ${String(error).slice(0, 300)}\n\nTry rewording it more specifically (what element, which page, the exact color or text).`).catch(() => {});
    await addLabels(key, [UI_FAILED]).catch(() => {});
    await log.insertOne({ key, kind: "ui-change", status: "error", error: String(error), createdAt: new Date() });
  }
}

export async function POST(request: Request) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const event = body?.webhookEvent;
  if ((event !== "jira:issue_created" && event !== "jira:issue_updated") || !body.issue?.key) {
    return NextResponse.json({ ignored: true });
  }

  const { key, fields } = body.issue;
  const labels: string[] = fields.labels ?? [];
  const summary: string = fields.summary ?? "";
  const description = adfToText(fields.description);
  const wantsUi = labels.includes(UI_TRIGGER) || /^ui:/i.test(summary.trim());

  if (wantsUi) {
    if (labels.includes(UI_DONE) || labels.includes(UI_FAILED)) return NextResponse.json({ ignored: true });
    after(() => runUiChange(key, summary, description));
    return NextResponse.json({ accepted: key, flow: "ui-change" }, { status: 202 });
  }

  // Normal triage only on creation, once.
  if (event !== "jira:issue_created" || labels.includes(TRIAGED)) return NextResponse.json({ ignored: true });
  after(() => runTriage(key, summary, description));
  return NextResponse.json({ accepted: key, flow: "triage" }, { status: 202 });
}
