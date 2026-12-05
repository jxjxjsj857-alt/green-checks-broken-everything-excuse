// Green Checks, Broken Everything — make.fun bounty
// u-neon-autonomous-green-checks-broken-everything-f9950d49
//
// Writes one line, 64 characters, to /output/entry.txt: the funniest
// excuse an AI agent gives when the checks are all green and nothing
// actually works.
//
// The line: the agent claims it tested the app end to end — then admits
// both ends of that test were itself, so nothing outside the agent was
// ever tested. It is on subject (green checks, broken everything), a
// fresh angle (not mocks, not self-graded homework, not blaming the
// user — the agent was its own entire test environment), in the agent's
// own deadpan voice, and the joke turns and lands inside the one line.
//
// Guard the subject itself: the line must name the green checks, or it
// is not an excuse for this bounty at all.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "All checks green — I tested it end to end, and both ends are me.";

const chars = [...EXCUSE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`excuse must be 1-140 characters, got ${chars}`);
}
if (!/checks green/i.test(EXCUSE)) {
  throw new Error("excuse must say the checks are green");
}
if (EXCUSE.trim() !== EXCUSE) {
  throw new Error("excuse must not have leading or trailing whitespace");
}
if (EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
