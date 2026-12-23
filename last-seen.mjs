// CC0. Look up a birth date in data/last-seen-sky.csv: node last-seen.mjs 2000-01-01
import { readFileSync } from 'node:fs';

const date = process.argv[2] ?? '';
const rows = readFileSync(new URL('data/last-seen-sky.csv', import.meta.url), 'utf8').trim().split('\n').slice(1).map(r => r.split(','));
const row = /^\d{4}-\d\d-\d\d$/.test(date) && rows.find(r => r[0] <= date && date <= r[1]);
if (!row) {
  console.error('Give a date from 1900-01-01 to 2030-12-31, as YYYY-MM-DD.');
  process.exit(1);
}
console.log(row.slice(2, 8).join(', '));
console.log(row[8] ? `last seen: ${row[8]} to ${row[9]}` : 'not seen since 3000 BC');
