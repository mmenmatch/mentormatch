import { readdir, readFile, mkdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";

const SRC = path.resolve("content/data/as-level");
const OUT = path.resolve("public/pyq-data/a-level");

async function main() {
  await rm(OUT, { recursive: true, force: true });
  for (const f of await readdir(SRC)) {
    if (!f.endsWith(".json")) continue;
    const [curriculum, subject] = f.replace(".json", "").split("-"); // caie-physics.json
    const mod = JSON.parse(await readFile(path.join(SRC, f), "utf8"));
    const bank: any = Object.values(mod)[0];
    const dir = path.join(OUT, curriculum, subject);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.json"), JSON.stringify({ total: bank.total, topics: bank.topics }));
    for (const [topic, qs] of Object.entries(bank.questions ?? {})) {
      await writeFile(path.join(dir, `${topic}.json`), JSON.stringify(qs));
    }
    console.log(`✓ a-level/${curriculum}/${subject}`);
  }
}
main();
