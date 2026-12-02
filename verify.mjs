import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const out = "/output/entry.txt";

function runOnce() {
  const r = spawnSync("node", ["main.ts"], { encoding: "utf8" });
  if (r.status !== 0) {
    console.error("main.ts failed:", r.stderr);
    process.exit(1);
  }
  return readFileSync(out);
}

const a = runOnce();
const b = runOnce();
const textA = new TextDecoder("utf-8", { fatal: true }).decode(a);
const textB = new TextDecoder("utf-8", { fatal: true }).decode(b);
const hashA = createHash("sha256").update(a).digest("hex");
const hashB = createHash("sha256").update(b).digest("hex");

console.log("line:", JSON.stringify(textA));
console.log("chars:", [...textA].length);
console.log("run1 sha256:", hashA);
console.log("run2 sha256:", hashB);

if (textA.includes("\n") || textA.includes("\r")) {
  console.error("FAIL: not exactly one line");
  process.exit(1);
}
if ([...textA].length < 1 || [...textA].length > 140) {
  console.error("FAIL: length out of 1-140");
  process.exit(1);
}
if (textA.trim().length === 0) {
  console.error("FAIL: blank");
  process.exit(1);
}
if (!/water/i.test(textA)) {
  console.error("FAIL: no watering complaint in the line");
  process.exit(1);
}
if (hashA !== hashB || textA !== textB) {
  console.error("FAIL: runs are not byte-identical");
  process.exit(1);
}
console.log("OK: valid, one line, deterministic");
