/** Export a plan's key days as an .ics calendar file any calendar app can import. */

import type { GeneratedPlan } from './planner.ts';
import { addDays } from './dates.ts';

function escapeText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

function compact(isoDate: string): string {
  return isoDate.replace(/-/g, '');
}

/** Fold lines longer than 75 octets, as the iCalendar format requires. */
function fold(line: string): string {
  if (line.length <= 75) return line;
  const parts: string[] = [];
  let rest = line;
  parts.push(rest.slice(0, 75));
  rest = rest.slice(75);
  while (rest.length > 0) {
    parts.push(' ' + rest.slice(0, 74));
    rest = rest.slice(74);
  }
  return parts.join('\r\n');
}

export interface IcsOptions {
  /** Include every study day, not only mocks, reviews and the test. */
  includeStudyDays?: boolean;
  /** Timestamp for DTSTAMP, e.g. "20260101T000000Z". Pass a fixed value in tests. */
  stamp?: string;
}

export function planToIcs(plan: GeneratedPlan, options: IcsOptions = {}): string {
  const stamp = options.stamp ?? new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//IELTS Band Booster//Study Plan//EN',
    'CALSCALE:GREGORIAN',
  ];
  for (const day of plan.days) {
    const keyDay = day.type === 'mock' || day.type === 'review' || day.type === 'test' || day.type === 'taper';
    if (!keyDay && !(options.includeStudyDays && day.type === 'study')) continue;
    const summary = day.type === 'test' ? 'IELTS test day' : `IELTS: ${day.label}`;
    const description = day.blocks.map((b) => `${b.minutes} min: ${b.title}`).join('\n');
    lines.push(
      'BEGIN:VEVENT',
      `UID:${compact(day.date)}-${day.type}@ielts-band-booster`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compact(day.date)}`,
      `DTEND;VALUE=DATE:${compact(addDays(day.date, 1))}`,
      fold(`SUMMARY:${escapeText(summary)}`),
    );
    if (description) lines.push(fold(`DESCRIPTION:${escapeText(description)}`));
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.join('\r\n') + '\r\n';
}
