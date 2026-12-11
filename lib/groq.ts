/** Minimal Groq chat call that returns a parsed JSON object. */
export async function groqJson(system: string, user: string, maxTokens = 2000): Promise<unknown> {
  for (let attempt = 1; ; attempt++) {
    const res = await call(system, user, maxTokens);
    if (res.status === 429 && attempt < 4) {
      // Free tier is token-per-minute limited: wait for the time Groq suggests, then retry.
      const m = /try again in ([\d.]+)s/i.exec(await res.text());
      await new Promise((r) => setTimeout(r, Math.min(60, Number(m?.[1] ?? 20) + 2) * 1000));
      continue;
    }
    if (!res.ok) throw new Error(`Groq ${res.status}: ${await res.text()}`);
    const text: string = (await res.json()).choices?.[0]?.message?.content ?? "";
    return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
  }
}

function call(system: string, user: string, maxTokens: number) {
  return fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY ?? ""}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
      max_tokens: maxTokens + 1000, // headroom for the model's reasoning tokens
      reasoning_effort: "low",
      temperature: 0.1,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
}
