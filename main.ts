// Entry for make.fun's "What You'd Do With Your Last $100" bounty
// (u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574),
// Node 22, standard library only.
//
// The task: one line, 280 characters at most — exactly what you would
// spend your last hundred dollars on and why. The line below is exact
// about both the purchase and the reason: a second-hand espresso
// machine, because if you are going broke you may as well be going
// broke caffeinated and employable at any café. It is convincing
// because it turns the last $100 into a skill and a job, not just a
// purchase, and funny because the plan is one bad week from being
// tested.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 280 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "I'd spend my last $100 on a second-hand espresso machine, because if I'm going broke, I'm going broke caffeinated and employable at any café.";

const MAX_CHARS = 280;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
