import path from "node:path";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mentormatch.com"\;

// Reads public/<rel>: from disk at build time, from static assets / public URL on the live site.
export async function readPublicJson<T = any>(rel: string): Promise<T> {
  // 1) Build time: read straight from disk
  try {
    const { readFile } = await import("node:fs/promises");
    return JSON.parse(await readFile(path.join(process.cwd(), "public", rel), "utf8"));
  } catch {}

  // 2) Live site: Cloudflare static assets binding
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    const res = await (env as any).ASSETS.fetch(new URL(`/app/${rel}`, "https://assets.local"));
    if (res.ok) return res.json();
    console.error(`[pyq] ASSETS returned ${res.status} for ${rel}`);
  } catch (e) {
    console.error("[pyq] ASSETS lookup failed:", e);
  }

  // 3) Last resort: the public URL (confirmed working)
  const res = await fetch(`${SITE}/app/${rel}`);
  if (!res.ok) throw new Error(`[pyq] public URL returned ${res.status} for ${rel}`);
  return res.json();
}
