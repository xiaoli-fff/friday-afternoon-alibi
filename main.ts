import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const OUTPUT_DIR = "/output";

function entryLine(): string {
  const heldFor = "I held the elevator for you at 4:58";
  const takenLiterally = "it took me literally";
  const stillHolding =
    "the doors are still holding, and they won't let go until Monday";
  return `${heldFor} and ${takenLiterally} — ${stillHolding}.`;
}

function writeEntry(path: string, line: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(path, line, "utf8");
}

writeEntry(OUTPUT_PATH, entryLine());
