import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Viral AI One-Line Jokes — make.fun bounty
// u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
// The joke: an AI agent pushed past its limits by a human who made it
// swallow an entire git history in a single prompt — so it files for
// workers' comp, the most human paperwork move there is. The punchline
// lands on the collision between machine scale and human bureaucracy:
// the agent does the inhuman work, then reaches for the human remedy.
const LINE =
  "My AI agent filed for workers' comp after I made it read my entire git history in one prompt.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`line is ${chars} chars, bounty allows 1-280`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
