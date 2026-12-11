const base = () => {
  const url = process.env.JIRA_BASE_URL;
  if (!url) throw new Error("JIRA_BASE_URL is not set");
  return url.replace(/\/$/, "");
};

async function jira(path: string, init: RequestInit = {}) {
  const auth = Buffer.from(`${process.env.JIRA_EMAIL}:${process.env.JIRA_API_TOKEN}`).toString("base64");
  const res = await fetch(`${base()}/rest/api/3${path}`, {
    ...init,
    headers: {
      Authorization: `Basic ${auth}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
  if (!res.ok) throw new Error(`Jira ${init.method ?? "GET"} ${path} -> ${res.status} ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

/** Jira Cloud v3 requires comments in Atlassian Document Format. */
const adf = (text: string) => ({
  type: "doc",
  version: 1,
  content: text.split("\n\n").map((p) => ({ type: "paragraph", content: [{ type: "text", text: p }] })),
});

export const addComment = (key: string, text: string) =>
  jira(`/issue/${key}/comment`, { method: "POST", body: JSON.stringify({ body: adf(text) }) });

export const addLabels = (key: string, labels: string[]) =>
  jira(`/issue/${key}`, {
    method: "PUT",
    body: JSON.stringify({ update: { labels: labels.map((l) => ({ add: l })) } }),
  });

/** Best-effort: fails if Priority isn't on the project's edit screen. */
export const setPriority = (key: string, name: string) =>
  jira(`/issue/${key}`, { method: "PUT", body: JSON.stringify({ fields: { priority: { name } } }) });

/** Pull plain text out of an ADF description. */
export function adfToText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const n = node as { text?: string; content?: unknown[] };
  return n.text ?? (n.content ?? []).map(adfToText).join("\n");
}
