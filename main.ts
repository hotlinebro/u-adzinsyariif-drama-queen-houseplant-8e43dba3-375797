// u-adzinsyariif-drama-queen-houseplant-8e43dba3
// One-line complaint from an unwatered houseplant, <=140 chars.
// Writes /output/entry.txt after a self-check gate.
// Judge brief (RULES.txt): on-subject complaint first (neglect clear in the
// line), then high stakes (betrayal/doom/wounded dignity), then a real laugh
// (deadpan, absurd precision, or a turn at the end), one clear voice, fresh angle.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Day twelve without water. I am not dying — I am documenting this betrayal for the next plant you buy.";

// Self-check gate (mirrors the sealed gate in RULES.txt):
// /output/entry.txt must be UTF-8 text of 1 to 140 characters, not only whitespace.
function selfCheck(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`gate failed: entry is ${text.length} chars, must be 1-140`);
  }
  if (!text.trim()) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("gate failed: entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("gate failed: entry has leading or trailing whitespace");
  }
}

selfCheck(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Read-back verification: the file on disk must be byte-identical to the
// gated entry, so a silent write failure can never pass as a valid entry.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== ENTRY) {
  throw new Error("gate failed: /output/entry.txt differs from the gated entry");
}
selfCheck(onDisk);
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
