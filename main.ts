// Name the Final Boss — u-shino-name-the-final-boss-bba81f6d
// One original name for a video game's final boss, 1-3 words, nothing else.
// The program writes the name to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "Vharok, the Unmaking";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const text = NAME.trim();
  if (text.length < 1 || text.length > 60) {
    throw new Error(`boss name must be 1-60 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("boss name must not be only whitespace");
  }
  // The entry is the name and nothing else: one line, no line breaks.
  if (/[\r\n]/.test(text)) {
    throw new Error("boss name must be a single line");
  }
  // A boss name is short: one to five words, so it reads as a name.
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 1 || words.length > 5) {
    throw new Error(`boss name must be 1-5 words, got ${words.length}`);
  }

  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, text, "utf8");

  // Read back and confirm the file holds exactly the validated name.
  const written = readFileSync(entryPath, "utf8");
  if (written !== text) {
    throw new Error("entry.txt does not match the validated name");
  }

  console.log(`wrote entry.txt (${text.length} chars): ${text}`);
}

main();
