const repo = () => {
  const r = process.env.GITHUB_REPO;
  if (!r) throw new Error("GITHUB_REPO is not set (owner/name)");
  return r;
};
export const baseBranch = () => process.env.GITHUB_BASE_BRANCH || "main";

async function gh(path: string, init: RequestInit = {}) {
  const res = await fetch(`https://api.github.com/repos/${repo()}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...init.headers,
    },
  });
  if (!res.ok) throw new Error(`GitHub ${init.method ?? "GET"} ${path} -> ${res.status} ${await res.text()}`);
  return res.json();
}

export async function listFiles(): Promise<string[]> {
  const t = await gh(`/git/trees/${baseBranch()}?recursive=1`);
  return (t.tree as { path: string; type: string }[]).filter((n) => n.type === "blob").map((n) => n.path);
}

export async function readFile(path: string): Promise<{ content: string; sha: string }> {
  const f = await gh(`/contents/${path}?ref=${baseBranch()}`);
  return { content: Buffer.from(f.content, "base64").toString("utf8"), sha: f.sha };
}

export async function createBranch(name: string) {
  const ref = await gh(`/git/ref/heads/${baseBranch()}`);
  await gh(`/git/refs`, { method: "POST", body: JSON.stringify({ ref: `refs/heads/${name}`, sha: ref.object.sha }) });
}

export const commitFile = (path: string, content: string, sha: string, branch: string, message: string) =>
  gh(`/contents/${path}`, {
    method: "PUT",
    body: JSON.stringify({ message, content: Buffer.from(content, "utf8").toString("base64"), sha, branch }),
  });

export async function openPullRequest(branch: string, title: string, body: string): Promise<string> {
  const pr = await gh(`/pulls`, {
    method: "POST",
    body: JSON.stringify({ title, head: branch, base: baseBranch(), body }),
  });
  return pr.html_url as string;
}

export const deleteBranch = (name: string) => gh(`/git/refs/heads/${name}`, { method: "DELETE" }).catch(() => {});
