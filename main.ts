// One Sentence, One Unpopular Truth — a make.fun one-line entry program
// (Node 22, standard library only).
//
// The contest gate reads exactly one short line of text from /output/entry.txt;
// this program writes the entry line there. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The truth is built as a reassurance that turns around halfway: the first
// half comforts, the second half explains why the comfort is universal.
const HALVES = [
  'Nobody thinks about you nearly as much as you fear — ',
  "everyone is far too busy worrying that you're thinking about them.",
];

function truth(): string {
  return HALVES.join('');
}

function print(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), text + '\n', 'utf8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = truth();
print(outDir, line);
console.log(`wrote entry.txt (${line.length} chars)`);
