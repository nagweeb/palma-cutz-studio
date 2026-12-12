import type { DayHours, HoursOverride } from '../config/site';

/** Wall-clock parts of `date` in the given IANA time zone. */
export function zonedParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const year = get('year');
  const month = get('month');
  const day = get('day');
  // A calendar date with no time zone attached, used only for day arithmetic.
  const civil = new Date(Date.UTC(year, month - 1, day));
  return { year, month, day, minutes: get('hour') * 60 + get('minute'), weekday: civil.getUTCDay(), civil };
}

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** "20:00" → "8 PM", "09:30" → "9:30 AM" */
export function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

type Slot = { open: string; close: string } | null;

/** Hours for a calendar date, honoring overrides. */
export function hoursForDate(civil: Date, week: DayHours[], overrides: HoursOverride[]): { slot: Slot; label?: string } {
  const iso = isoDate(civil);
  const o = overrides.find((x) => x.date === iso);
  if (o) {
    if (o.closed || !o.open || !o.close) return { slot: null, label: o.label };
    return { slot: { open: o.open, close: o.close }, label: o.label };
  }
  const d = week.find((x) => x.day === civil.getUTCDay());
  return { slot: d && d.open && d.close ? { open: d.open, close: d.close } : null };
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export type OpenStatus = { open: boolean; text: string; weekday: number };

/**
 * Status line for the given moment, e.g.
 *   "Open now · Closes at 8 PM"
 *   "Closed · Opens today at 10 AM"
 *   "Closed · Opens tomorrow at 9 AM"
 *   "Closed for Christmas Day · Opens Saturday at 9 AM"
 */
export function openStatus(now: Date, timeZone: string, week: DayHours[], overrides: HoursOverride[]): OpenStatus {
  const z = zonedParts(now, timeZone);
  const today = hoursForDate(z.civil, week, overrides);

  if (today.slot) {
    const o = toMin(today.slot.open);
    const c = toMin(today.slot.close);
    if (z.minutes >= o && z.minutes < c) {
      const left = c - z.minutes;
      const prefix = left <= 60 ? 'Open now · Closes soon at' : 'Open now · Closes at';
      return { open: true, text: `${prefix} ${formatTime(today.slot.close)}`, weekday: z.weekday };
    }
    if (z.minutes < o) {
      return { open: false, text: `Closed · Opens today at ${formatTime(today.slot.open)}`, weekday: z.weekday };
    }
  }

  const closedPrefix = !today.slot && today.label ? `Closed for ${today.label}` : 'Closed';
  for (let i = 1; i <= 14; i++) {
    const d = new Date(z.civil.getTime() + i * 86_400_000);
    const h = hoursForDate(d, week, overrides);
    if (h.slot) {
      const when = i === 1 ? 'tomorrow' : WEEKDAYS[d.getUTCDay()];
      return { open: false, text: `${closedPrefix} · Opens ${when} at ${formatTime(h.slot.open)}`, weekday: z.weekday };
    }
  }
  return { open: false, text: closedPrefix, weekday: z.weekday };
}

/** "10 AM – 8 PM" or "Closed" */
export function rangeLabel(d: { open: string | null; close: string | null }) {
  return d.open && d.close ? `${formatTime(d.open)} – ${formatTime(d.close)}` : 'Closed';
}
