// Doomsday entry: one specific date plus a silly reason, at most 120 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const doomsdayLine =
  "The world ends on Tuesday, April 1, 2031, at 11:59 PM, when the last server rack is unplugged for a vape charge.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", doomsdayLine, "utf8");
console.log(doomsdayLine);
console.log(doomsdayLine.length);
