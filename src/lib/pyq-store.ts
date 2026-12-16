import path from "node:path";

// Reads public/<rel>. Build time: from disk. Live site: from the uploaded static files.
export async function readPublicJson<T = any>(rel: string): Promise<T> {
  try {
    const { readFile } = await import("node:fs/promises");
    return JSON.parse(await readFile(path.join(process.cwd(), "public", rel), "utf8"));
  } catch {
    // not on disk (running on Cloudflare) → read from static assets
  }
  const { getCloudflareContext } = await import("@opennextjs/cloudflare");
  const { env } = await getCloudflareContext({ async: true });
  const res = await (env as any).ASSETS.fetch(new URL(`/app/${rel}`, "https://assets.local"));
  if (!res.ok) throw new Error(`Missing ${rel} (${res.status})`);
  return res.json();
}
