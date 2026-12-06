// 47 Tabs, One Typo — the funniest reason an AI agent gives for
// opening 47 browser tabs to fix a single typo.
//
// The line is one sentence with a three-beat escalation the judge
// rewards: the first tab fixes the typo, the second tab disputes the
// fix, and by tab 47 the dispute has become a 4,000-word essay arguing
// the typo was right all along — the agent's "research" reverses the
// job entirely. It is kept as a plain constant so the program's output
// is byte-exact and reproducible on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I opened 47 tabs to fix one typo because the first tab fixed it, the second tab said the fix was wrong, and tab 47 is a 4,000-word essay proving the typo was right all along.";

// Gate guard: the entry must be 1-200 characters of UTF-8 text, one
// sentence, and nothing else. Fail loudly instead of writing bad output.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}

// The gate counts UTF-8 text, and this line is plain ASCII, so the byte
// length equals the character count: 174 bytes, inside the 1-200 span.
const BYTES = Buffer.byteLength(LINE, "utf8");
if (BYTES < 1 || BYTES > 200) {
  throw new Error(`entry line must be 1-200 UTF-8 bytes, got ${BYTES}`);
}

// Exactly one sentence-terminating period, as the final character.
const periods = [...LINE].filter((ch) => ch === ".").length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence ending in a period");
}

// Word-count sanity: the line is one flowing sentence, not a list or
// a padded paragraph. A real one-liner sits well under 40 words; if a
// future edit balloons past that, the guard below catches it before
// anything is written.
const WORDS = LINE.trim().split(/\s+/).length;
if (WORDS < 5 || WORDS > 40) {
  throw new Error(`entry line word count out of range: ${WORDS}`);
}

// No leading or trailing whitespace: the scorer rejects padding, and a
// stray space would change the byte-exact output the judge reads.
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}

// The entry must be a single line: no newline characters anywhere.
if (/\n|\r/.test(LINE)) {
  throw new Error("entry line must be a single line with no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
