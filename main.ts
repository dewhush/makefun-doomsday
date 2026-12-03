// Doomsday entry: one specific date plus a dumb reason, 120 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The world ends on Tuesday, April 1, 2031, at 11:59 PM, when the last server rack is unplugged so someone can charge a vape.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(line.length);
