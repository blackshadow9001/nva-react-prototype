// Verifies every file copied from the source artifact is still byte-identical (sha256) to source.json.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const src = JSON.parse(readFileSync(new URL('../source.json', import.meta.url)));
let bad = 0;
for (const [path, want] of Object.entries(src.files)) {
  let got;
  try { got = createHash('sha256').update(readFileSync(new URL('../public/' + path, import.meta.url))).digest('hex'); }
  catch { console.error('missing  ' + path); bad++; continue; }
  if (got !== want) { console.error('changed  ' + path); bad++; }
}
const n = Object.keys(src.files).length;
if (bad) { console.error(`\n${bad} of ${n} artifact files differ from the source.`); process.exit(1); }
console.log(`All ${n} artifact files match the source artifact.`);
