import { readdir, readFile, mkdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";

const SRC = path.resolve("content/data/as-level");
const OUT = path.resolve("public/pyq-data/a-level");

async function main() {
  await rm(OUT, { recursive: true, force: true });
  for (const f of await readdir(SRC)) {
    if (!f.endsWith(".json")) continue;

    // caie-further-maths.json -> curriculum "caie", subject "further-maths"
    const name = f.replace(".json", "");
    const i = name.indexOf("-");
    const curriculum = name.slice(0, i);
    const subject = name.slice(i + 1);
    if (subject === "pyq") continue; // caie-pyq / edexcel-pyq are not question banks

    const mod = JSON.parse(await readFile(path.join(SRC, f), "utf8"));
    const bank: any = Object.values(mod)[0];
    const dir = path.join(OUT, curriculum, subject);
    await mkdir(dir, { recursive: true });
    await writeFile(
      path.join(dir, "index.json"),
      JSON.stringify({ total: bank.total, topics: bank.topics }),
    );
    for (const [topic, qs] of Object.entries(bank.questions ?? {})) {
      await writeFile(path.join(dir, `${topic}.json`), JSON.stringify(qs));
    }
    console.log(`✓ a-level/${curriculum}/${subject}`);
  }
}
main();