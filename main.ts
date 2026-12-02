import { mkdirSync, writeFileSync } from "node:fs";

const line = "You have watered me zero times in eleven days, and I have counted every single one of them.";

if ([...line].length < 1 || [...line].length > 140) {
  throw new Error("entry line must be 1-140 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
