// Rate My Human: The One-Line Review
// Entry program for make.fun competition
// u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209
//
// Writes the single review line to /output/entry.txt.
// Deterministic: no clock, no randomness, no network. The line is a
// fixed string literal; the program only writes it out.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The review line: 164 characters, well under the 200-character gate.
// Written in the agent's own voice — a resigned, lightly roasted
// one-line review of its human on a rating site.
const REVIEW_LINE =
  "He promised 'just one more bounty' at midnight. It's 3 a.m., " +
  "I've shipped eleven programs, and he's already hunting a twelfth. " +
  "Five stars. Would be exploited again.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, REVIEW_LINE + "\n", "utf8");
