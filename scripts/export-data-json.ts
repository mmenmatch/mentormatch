import { readdir, stat, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SRC = path.resolve("src/data");
const OUT = path.resolve("content/data");
const MIN_SIZE = 1_000_000; // only convert files over 1 MB

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => {
      const p = path.join(dir, e.name);
      return e.isDirectory() ? walk(p) : Promise.resolve([p]);
    })
  );
  return files.flat();
}

async function main() {
  for (const file of await walk(SRC)) {
const isALevel = file.includes(`${path.sep}as-level${path.sep}`);
if (!file.endsWith(".ts") || (!isALevel && (await stat(file)).size < MIN_SIZE)) continue;
    const mod = await import(pathToFileURL(file).href);
    const exports = Object.fromEntries(
      Object.entries(mod).filter(([k]) => k !== "__esModule")
    );

    for (const [k, v] of Object.entries(exports)) {
      if (typeof v === "function") {
        console.warn(`⚠️  ${file}: export "${k}" is a function and will be dropped`);
      }
    }

    const rel = path.relative(SRC, file).replace(/\.ts$/, ".json");
    const out = path.join(OUT, rel);
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, JSON.stringify(exports));
    console.log(`✓ ${rel}`);
  }
}

main();
