import { mkdirSync, writeFileSync } from 'node:fs';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, 'I saw you wave, remembered 214 mornings of no good morning, and drove past like a petty twelve-tonne grudge.');
