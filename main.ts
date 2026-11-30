// The Funniest Excuse for Skipping a Meeting — one-liner entry.
// Writes a single funny excuse line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). No network, no inputs, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, my toddler renamed this meeting 'Daddy's nap time' and I have decided to respect her authority.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate: entry.txt must be 1–140 UTF-8 characters, not only whitespace.
// Write the line exactly, with no trailing newline, so the file content
// is the line itself and nothing else.
const chars = [...LINE].length;
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry length ${chars} is outside the 1–140 gate`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
