// The Funniest Deadline Excuse — make.fun bounty entry.
//
// The entry is a single line of text, at most 120 characters: the funniest
// excuse a human gives for missing a deadline. This program writes that line
// to /output/entry.txt, where a sealed scorer checks it is 1-120 characters
// of UTF-8 text and an AI judge compares it pairwise against the other
// entries, keeping the funnier one each time.
//
// The line itself: a concrete human detail (a toddler, a renamed report),
// spoken the way a real person would actually say it out loud, with a
// surprise ending instead of a familiar apology.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse. Exactly 100 characters, no trailing newline in the file.
const EXCUSE =
  "My toddler renamed the final report 'poop' and I spent the whole morning explaining that to my boss.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`Excuse must be 1-120 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Excuse must not be only white space.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(EXCUSE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
  console.log(`Valid: ${[...EXCUSE].length} characters, non-blank.`);
  console.log(`Wrote ${EXCUSE.length} characters to ${OUTPUT_PATH}`);
  console.log(EXCUSE);
}

main();
