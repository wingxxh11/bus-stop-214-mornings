import { execSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const sentence = 'I saw you wave, remembered 214 mornings of no good morning, and drove past like a petty twelve-tonne grudge.';
const dirs = [];
for (let i = 0; i < 2; i++) {
  const d = mkdtempSync(join(tmpdir(), 'busstop-'));
  dirs.push(d);
  execSync('node main.ts', { env: { ...process.env, MAKEFUN_OUTPUT_DIR: d }, stdio: 'inherit' });
}
const a = readFileSync(join(dirs[0], 'entry.txt'));
const b = readFileSync(join(dirs[1], 'entry.txt'));
if (a.length !== 108) throw new Error(`byte count ${a.length} != 108`);
if (!a.equals(b)) throw new Error('outputs differ');
const text = a.toString('utf8');
if (text !== sentence) throw new Error('content mismatch');
if (!text.endsWith('.')) throw new Error('does not end with period');
const sentenceCount = text.split(/[.!?]/).filter(s => s.trim()).length;
if (sentenceCount !== 1) throw new Error(`sentence count ${sentenceCount}`);
console.log('PASS: byte-identical, 108 bytes, one sentence, ends with period');
for (const d of dirs) rmSync(d, { recursive: true, force: true });
