/**
 * Opening-hours logic tests. Run with:  npm run test:hours
 * (Node 22.18+ runs TypeScript directly.)
 */
import { openStatus } from '../src/lib/hours.ts';
import type { DayHours, HoursOverride } from '../src/config/site.ts';

const week: DayHours[] = [
  { day: 1, name: 'Monday', open: '10:00', close: '20:00' },
  { day: 2, name: 'Tuesday', open: '10:00', close: '20:00' },
  { day: 3, name: 'Wednesday', open: '10:00', close: '20:00' },
  { day: 4, name: 'Thursday', open: '10:00', close: '20:00' },
  { day: 5, name: 'Friday', open: '10:00', close: '20:00' },
  { day: 6, name: 'Saturday', open: '09:00', close: '20:00' },
  { day: 0, name: 'Sunday', open: '09:00', close: '17:00' },
];
const holidays: HoursOverride[] = [
  { date: '2026-12-25', label: 'Christmas Day', closed: true },
  { date: '2026-12-31', label: 'New Year’s Eve', open: '09:00', close: '15:00' },
];
const TZ = 'America/New_York';

// [ISO instant (UTC), expected text, overrides?]
const cases: [string, string, HoursOverride[]?][] = [
  ['2026-12-14T14:30:00Z', 'Closed · Opens today at 10 AM'], // Mon 9:30 EST
  ['2026-12-14T15:00:00Z', 'Open now · Closes at 8 PM'], // Mon 10:00 EST
  ['2026-12-15T00:30:00Z', 'Open now · Closes soon at 8 PM'], // Mon 19:30 EST
  ['2026-12-15T01:00:00Z', 'Closed · Opens tomorrow at 10 AM'], // Mon 20:00 EST
  ['2026-12-15T03:00:00Z', 'Closed · Opens tomorrow at 10 AM'], // Mon 22:00 EST (Tue in UTC)
  ['2026-12-12T02:00:00Z', 'Closed · Opens tomorrow at 9 AM'], // Fri 21:00 EST → Sat
  ['2026-12-13T04:59:00Z', 'Closed · Opens tomorrow at 9 AM'], // Sat 23:59 EST → Sun
  ['2026-12-13T13:59:00Z', 'Closed · Opens today at 9 AM'], // Sun 8:59 EST
  ['2026-12-13T21:30:00Z', 'Open now · Closes soon at 5 PM'], // Sun 16:30 EST
  ['2026-12-13T22:00:00Z', 'Closed · Opens tomorrow at 10 AM'], // Sun 17:00 EST → Mon
  ['2026-07-06T14:30:00Z', 'Open now · Closes at 8 PM'], // Mon 10:30 EDT (summer time)
  ['2026-07-06T13:30:00Z', 'Closed · Opens today at 10 AM'], // Mon 9:30 EDT
  ['2026-12-25T02:00:00Z', 'Closed · Opens Saturday at 9 AM', holidays], // Thu 21:00, Fri 25th closed
  ['2026-12-25T17:00:00Z', 'Closed for Christmas Day · Opens tomorrow at 9 AM', holidays],
  ['2026-12-31T19:00:00Z', 'Open now · Closes soon at 3 PM', holidays], // NYE 14:00, special hours
  ['2026-12-31T21:00:00Z', 'Closed · Opens tomorrow at 10 AM', holidays], // NYE 16:00 → Fri Jan 1
];

let failed = 0;
for (const [iso, expected, ov] of cases) {
  const got = openStatus(new Date(iso), TZ, week, ov ?? []).text;
  const ok = got === expected;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${iso}  →  ${got}${ok ? '' : `   (expected: ${expected})`}`);
}
console.log(failed ? `\n${failed} failed` : `\nAll ${cases.length} passed`);
process.exit(failed ? 1 : 0);
