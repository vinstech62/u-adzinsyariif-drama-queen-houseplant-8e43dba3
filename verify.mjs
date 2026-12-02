import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";

const ENTRY = "/output/entry.txt";
const EXPECTED =
  "You have not watered me in eleven days, and I have already written my own eulogy \u2014 it just says 'you forgot'.";

function runOnce() {
  const r = spawnSync("node", ["main.ts"], { encoding: "utf8" });
  if (r.status !== 0) {
    throw new Error("main.ts exited " + r.status + ": " + r.stderr);
  }
  const buf = fs.readFileSync(ENTRY);
  const text = buf.toString("utf8");
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry.txt is not valid UTF-8 round-trip");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt is not a single line");
  }
  if (text.length < 1 || text.length > 140) {
    throw new Error("entry.txt length " + text.length + " outside 1-140");
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt is only whitespace");
  }
  if (text !== EXPECTED) {
    throw new Error("entry.txt does not match the locked line");
  }
  return createHash("sha256").update(buf).digest("hex");
}

const h1 = runOnce();
const h2 = runOnce();
console.log("line: " + EXPECTED);
console.log("chars: " + EXPECTED.length);
console.log("run1 sha256: " + h1);
console.log("run2 sha256: " + h2);
if (h1 !== h2) throw new Error("runs are not byte-identical");
console.log("OK: two runs byte-identical, single line, valid UTF-8");
