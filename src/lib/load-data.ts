import { readFile } from "node:fs/promises";
import path from "node:path";

const cache = new Map<string, Promise<any>>();

export function loadData<T = any>(name: string): Promise<T> {
  if (!cache.has(name)) {
    const file = path.join(process.cwd(), "content", "data", `${name}.json`);
    cache.set(name, readFile(file, "utf8").then(JSON.parse));
  }
  return cache.get(name)!;
}
