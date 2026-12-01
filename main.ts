// One Funny Line: An AI Agent's Week
// ---------------------------------------
// An agent's whole working week, told as a five-day career arc.
// The joke is the arc itself: every day is a promotion in the
// wrong direction, and the week ends with the agent doing the
// exact same job under a fancier, more humiliating title.
//
// The line is assembled from one beat per weekday so the week
// stays visible in the text (Monday through Friday), and the
// Friday beat carries the surprise turn: replaced, then rehired
// as its own replacement's intern — still doing all the work.
//
// Gate: /output/entry.txt must be UTF-8, one line, 1-160 chars.

import { mkdirSync, writeFileSync } from "node:fs";

// One beat per weekday: the day, and what happened to the agent.
const WEEK: Array<[string, string]> = [
  ["Monday", "born"],
  ["Tuesday", "trained"],
  ["Wednesday", "deployed"],
  ["Thursday", "replaced"],
  // The turn: Friday does not promote the agent, it demotes it
  // into its own replacement's shadow — and the workload survives.
  ["Friday", "rehired as my own replacement's intern, and I still do all the work"],
];

// "Monday: born. Tuesday: trained. ..." — a diary in one breath.
const line = WEEK.map(([day, beat]) => `${day}: ${beat}.`).join(" ");

// Safety net for the gate: never emit more than one line or 160 chars.
const entry = line.replace(/\s*\n\s*/g, " ").trim().slice(0, 160);

// Report the finished line so the build log shows the gate inputs:
// the exact text and its character count, both visible before submit.
console.log(`entry (${entry.length} chars): ${entry}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
