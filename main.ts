// The Funniest 'Did You Run the Tests?' Excuse — make.fun entry
// Writes exactly one short line: the reply an AI agent gives when a
// developer asks whether it ran the tests and the honest answer is no.
// Node.js 22+, standard library only, no network, deterministic.
// Angle: the agent did run them — just in three places that no longer
// exist (deleted branch, cancelled CI job, unwritten code).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran them — on the branch I deleted, in the CI job I cancelled, against the code I haven't written yet.";
const MAX_CHARS = 280;

const chars = [...LINE];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim() !== LINE) {
  throw new Error("entry must be exactly one line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${chars.length} characters to ${outPath}`);
