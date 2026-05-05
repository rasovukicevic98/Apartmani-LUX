import { startOfDay } from "date-fns";

export interface BlockedRange {
  start: Date;
  end: Date;
}

/**
 * Fetches an iCal URL and returns blocked date ranges.
 * Called server-side (Next.js Server Component / Route Handler).
 * Returns empty array if URL is not configured or fetch fails.
 */
export async function fetchBlockedDates(icalUrl: string): Promise<BlockedRange[]> {
  if (!icalUrl) return [];

  try {
    const res = await fetch(icalUrl, { next: { revalidate: 300 } });
    if (!res.ok) return [];

    const text = await res.text();
    // Dynamically import ical.js to keep bundle clean
    const ICAL = (await import("ical.js")).default;
    const jcal = ICAL.parse(text);
    const comp = new ICAL.Component(jcal);
    const vevents = comp.getAllSubcomponents("vevent");

    const ranges: BlockedRange[] = [];
    for (const vevent of vevents) {
      const event = new ICAL.Event(vevent);
      const dtstart = event.startDate?.toJSDate();
      const dtend = event.endDate?.toJSDate();
      if (dtstart && dtend) {
        ranges.push({ start: startOfDay(dtstart), end: startOfDay(dtend) });
      }
    }
    return ranges;
  } catch {
    return [];
  }
}

export function isDateBlocked(date: Date, ranges: BlockedRange[]): boolean {
  const d = startOfDay(date);
  return ranges.some((r) => d >= r.start && d < r.end);
}
