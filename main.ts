// Where the GPS Finally Gives Up — entry program.
//
// Writes the single line a navigation device says out loud at the
// moment it finally gives up on you, to /output/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space. This program checks that
// before writing, so a bad line can never reach the judge. The output
// is a fixed string, so repeated runs write byte-identical files.
//
// Run: node main.ts  (grader runs Node 22.23.4; main.ts runs as-is)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: 66 characters, 13 words, one line.
// The device does the one thing a GPS is never supposed to do: it
// knows exactly where you are, and it simply refuses to tell you.
// A quiet act of betrayal, delivered in its flat voice — it stops
// helping not by breaking, but by withholding the answer it has.
const LINE =
  "I know exactly where you are. I am simply not telling you anymore.";

const MAX_CHARS = 200;

function main(): void {
  const text = LINE.trim();

  // Single line: no line breaks, no stage directions, just the text.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Gate: 1 to 200 characters of UTF-8 text, not only white space.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`${text.length} chars: ${text}`);
}

main();
