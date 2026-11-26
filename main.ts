import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Best Advice I Ever Got (u-pangg7-the-best-advice-i-ever-got-358cefb0):
// one sentence, 127 characters, chosen by internal scoring over 18 candidates
// (three-way tie at 24/25; C12 wins on criterion 2 — the most specific,
// least proverbial advice). The CrowLLM panel was unusable (rate limits /
// timeout on all three models), so the internal winner stands.
const LINE =
  "My father, coming home with concrete dust on his boots, said work you are ashamed of follows you home heavier than any toolbox.";

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single sentence on one line");
}
// Exactly one sentence: a single terminal period and no other sentence
// punctuation anywhere in the line, so the gate's "one sentence" reading
// cannot mistake an abbreviation or a second clause for a second sentence.
const terminators = (LINE.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !LINE.endsWith(".")) {
  throw new Error(`entry line must end with exactly one period, found ${terminators} terminators`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
