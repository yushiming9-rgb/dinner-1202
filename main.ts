import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

// One line, at most 180 characters, written to the output dir.
const ENTRY =
  "Cold pizza beats hot pizza, and reheating it only proves you never understood pizza in the first place.";

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log('entry.txt written:', ENTRY.length, 'chars');
