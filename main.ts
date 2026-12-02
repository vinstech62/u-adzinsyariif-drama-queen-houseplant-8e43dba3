const fs = require("node:fs");
const path = require("node:path");

const outDir = "/output";
const line = "You have not watered me in eleven days, and I have already written my own eulogy \u2014 it just says 'you forgot'.";

// The gate only accepts 1-140 characters: refuse to write anything else.
if (line.length < 1 || line.length > 140) {
  throw new Error("entry line must be 1-140 characters, got " + line.length);
}

fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const entryPath = path.join(outDir, "entry.txt");
fs.writeFileSync(entryPath, line, "utf8");
try {
  fs.chmodSync(entryPath, 0o644);
} catch (err) {
  // Best effort only: the file is already created 0644 by default, and a
  // failed chmod must never fail the run.
}
