import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, missed 9 - my smart lock chose 8:58 to update itself and locked me in my own hallway in socks.";

// Gate guard: refuse to write anything but one valid line (1-120 chars),
// so a future edit can never silently produce an invalid entry.
if (line.includes("\n") || line.trim().length === 0 || [...line].length > 120) {
  throw new Error("entry line fails the 1-120 single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", Buffer.from(line, "utf8"));
