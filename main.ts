// JSONL object filter: keep lines that parse as JSON objects, byte-for-byte.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Exactly one input file per run; refuse to guess when that does not hold.
const files = readdirSync(INPUT_DIR).filter((f) => f.endsWith('.in')).sort();
if (files.length !== 1) throw new Error(`expected exactly one .in file, found ${files.length}`);
const id = files[0].slice(0, -3);

const text = readFileSync(join(INPUT_DIR, files[0]), 'utf8');
// Split on LF only: CR stays part of the line (it is JSON whitespace, and a
// lone CR is not a line break). The segment after a final LF is '' and is
// dropped like every other blank line; a last line without LF is kept.
const lines = text.split('\n');
const kept: string[] = [];
for (const line of lines) {
  if (line === '') continue;
  let v: unknown;
  try { v = JSON.parse(line); } catch { continue; }
  if (v !== null && typeof v === 'object' && !Array.isArray(v)) kept.push(line);
}
// Every kept line is written with a trailing LF; no kept lines => empty file.
writeFileSync(join(OUTPUT_DIR, `${id}.out`), kept.length ? kept.join('\n') + '\n' : '');
