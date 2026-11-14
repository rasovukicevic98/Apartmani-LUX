import "server-only";

/**
 * Sinhronizacija kalendara (iCal) sa Booking.com, Airbnb i Google kalendarom.
 *
 * Linkovi se NE drže u kodu nego u env varijablama (lokalno u .env.local,
 * na hostingu u podešavanjima projekta), jer sadrže privatne tokene:
 *
 *   ICAL_APARTMENT_1_BOOKING=https://ical.booking.com/v1/export?t=...
 *   ICAL_APARTMENT_1_AIRBNB=https://www.airbnb.com/calendar/ical/....ics?s=...
 *   ICAL_APARTMENT_1_GOOGLE=https://calendar.google.com/calendar/ical/.../basic.ics
 *
 * Isto za APARTMENT_2, _3, _4. Bilo koji link može izostati.
 */

export const CALENDAR_SOURCES = ["booking", "airbnb", "google"] as const;
export type CalendarSource = (typeof CALENDAR_SOURCES)[number];

/** Zauzeti period. Datumi su "yyyy-MM-dd"; `end` je dan odjave (nije zauzet). */
export interface BlockedRange {
  start: string;
  end: string;
  source: CalendarSource;
  summary?: string;
}

/** Koliko često (u sekundama) se kalendari ponovo preuzimaju. */
export const CALENDAR_REVALIDATE_SECONDS = 900;

function envKey(slug: string, source: CalendarSource) {
  return `ICAL_${slug.toUpperCase().replace(/-/g, "_")}_${source.toUpperCase()}`;
}

export function getCalendarUrls(slug: string): Partial<Record<CalendarSource, string>> {
  const urls: Partial<Record<CalendarSource, string>> = {};
  for (const source of CALENDAR_SOURCES) {
    const url = process.env[envKey(slug, source)]?.trim();
    if (url) urls[source] = url;
  }
  return urls;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function toDateString(t: { year: number; month: number; day: number }) {
  return `${t.year}-${pad(t.month)}-${pad(t.day)}`;
}

function addDays(date: string, days: number) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

async function fetchSource(url: string, source: CalendarSource): Promise<BlockedRange[]> {
  try {
    const res = await fetch(url, {
      next: { revalidate: CALENDAR_REVALIDATE_SECONDS },
      headers: { "User-Agent": "Apartmani-LUX-calendar-sync" },
    });
    if (!res.ok) {
      console.error(`[kalendar] ${source}: HTTP ${res.status}`);
      return [];
    }
    const ICAL = (await import("ical.js")).default;
    const comp = new ICAL.Component(ICAL.parse(await res.text()));

    const ranges: BlockedRange[] = [];
    for (const vevent of comp.getAllSubcomponents("vevent")) {
      const status = String(vevent.getFirstPropertyValue("status") ?? "").toUpperCase();
      if (status === "CANCELLED") continue;

      const event = new ICAL.Event(vevent);
      if (!event.startDate) continue;
      const start = toDateString(event.startDate);
      let end = event.endDate ? toDateString(event.endDate) : start;

      // Događaj sa satnicom koji završava nakon ponoći zauzima i taj dan.
      if (event.endDate && !event.endDate.isDate &&
          (event.endDate.hour > 0 || event.endDate.minute > 0)) {
        end = addDays(end, 1);
      }
      if (end <= start) end = addDays(start, 1);

      ranges.push({ start, end, source, summary: event.summary || undefined });
    }
    return ranges;
  } catch (err) {
    console.error(`[kalendar] ${source}: greška pri čitanju`, err);
    return [];
  }
}

/** Svi zauzeti periodi za apartman, iz svih povezanih kalendara. */
export async function fetchBlockedDates(
  slug: string,
  options: { exclude?: CalendarSource[] } = {}
): Promise<BlockedRange[]> {
  const urls = getCalendarUrls(slug);
  const jobs = CALENDAR_SOURCES.filter(
    (s) => urls[s] && !options.exclude?.includes(s)
  ).map((s) => fetchSource(urls[s]!, s));

  const all = (await Promise.all(jobs)).flat();
  const today = new Date().toISOString().slice(0, 10);
  return all
    .filter((r) => r.end > addDays(today, -1))
    .sort((a, b) => a.start.localeCompare(b.start));
}
