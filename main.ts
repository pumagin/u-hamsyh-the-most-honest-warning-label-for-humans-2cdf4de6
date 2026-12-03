// The Most Honest Warning Label for Humans — one-line warning label.
// Writes the label to /output/entry.txt (or argv[2] if given).
// Gate: UTF-8 text, 1-180 chars, at most 25 words, single line.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Contains a human. Runs on spite, coffee, and an unshakeable belief it is the main character.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`gate: ${text.length} chars, must be 1-180`);
  }
  if (text.trim().length === 0) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be a single line");
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > 25) throw new Error(`gate: ${words} words, at most 25`);
}

function main(): void {
  const out = process.argv[2] ?? "/output";
  mkdirSync(out, { recursive: true });
  for (const child of readdirSync(out)) {
    rmSync(join(out, child), { recursive: true, force: true });
  }
  validate(LABEL);
  const target = join(out, "entry.txt");
  writeFileSync(target, LABEL, "utf8");
  // Read back and verify byte-for-byte what was written.
  const back = readFileSync(target, "utf8");
  if (back !== LABEL) throw new Error("read-back mismatch");
}

main();
