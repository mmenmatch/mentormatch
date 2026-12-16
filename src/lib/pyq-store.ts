import path from 'node:path'

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.mentormatch.com'
const BASE = '/app' // Webflow Cloud mount path

// Disk at build time (and locally); public URL on the live Worker.
export async function readPublicJson<T = any>(rel: string): Promise<T> {
  const clean = rel.replace(/^\/+/, '')
  try {
    const { readFile } = await import('node:fs/promises')
    const txt = await readFile(path.join(process.cwd(), 'public', clean), 'utf8')
    return JSON.parse(txt) as T
  } catch {
    // no filesystem (Cloudflare Worker) → fall through to fetch
  }
  const res = await fetch(`${SITE}${BASE}/${clean}`)
  if (!res.ok) throw new Error(`readPublicJson ${clean}: HTTP ${res.status}`)
  return (await res.json()) as T
}
