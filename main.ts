import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, my 3-year-old bolted me in the bathroom at 8:57 and went back to her cartoons.";

// Gate guard: refuse to write anything but one valid line (1-120 chars,
// not only whitespace), so a future edit can never silently produce an
// invalid entry. Counts code points, matching the gate's character cap.
const charCount = [...line].length;
if (line.includes("\n") || line.trim().length === 0 || charCount > 120) {
  throw new Error(`entry line fails the 1-120 single-line gate (${charCount} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", Buffer.from(line, "utf8"));
