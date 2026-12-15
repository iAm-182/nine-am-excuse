import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, missed 9 - my smart lock chose 8:58 to update itself and locked me in my own hallway in socks.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
