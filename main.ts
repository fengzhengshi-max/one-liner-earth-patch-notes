// Planet Earth v2.0 Patch Notes — entry program.
//
// Writes a single line in the voice of a software changelog for
// Planet Earth v2.0: a fix that finally shipped, a regression nobody
// asked for, and a known issue the planet still carries. Node 22, no
// dependencies, no network; run it twice and the file is
// byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "v2.0: Fixed — Mondays now ship with a snooze button. Regression — gravity still applies on weekends. Known issue — users still blame the Wi-Fi for their own typos.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 180;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  fail(`entry is ${ENTRY.length} chars, limit is ${MIN_LENGTH}-${MAX_LENGTH}`);
}
if (ENTRY.trim().length === 0) fail("entry must not be only whitespace");
if (ENTRY !== ENTRY.trim()) fail("entry must not start or end with whitespace");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
