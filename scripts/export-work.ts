// One-off: writes each piece in src/content/work.ts to its own JSON file in src/data/work/ (the content collection).
import { writeFileSync } from 'node:fs';
import { pieces } from '../src/content/work.ts';
const months: Record<string, string> = { January: '01', February: '02', March: '03', April: '04', May: '05', June: '06', July: '07', August: '08', September: '09', October: '10', November: '11', December: '12' };
for (const p of pieces) {
  const m = p.date?.match(/^(\d{1,2}) (\w+) (\d{4})$/);
  const sortDate = m ? `${m[3]}-${months[m[2]]}-${m[1].padStart(2, '0')}` : undefined;
  const { slug, ...rest } = p;
  writeFileSync(`src/data/work/${slug}.json`, JSON.stringify({ ...rest, sortDate, verified: true }, null, 2) + '\n');
}
console.log(`${pieces.length} pieces exported`);
