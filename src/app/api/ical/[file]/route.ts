import { apartments, getApartmentBySlug } from "@/lib/apartments";
import { CALENDAR_SOURCES, CalendarSource, fetchBlockedDates } from "@/lib/calendar";

/**
 * Izvoz kalendara za Booking.com / Airbnb:
 *   /api/ical/apartment-1.ics                 → svi zauzeti datumi
 *   /api/ical/apartment-1.ics?exclude=booking → bez rezervacija sa Booking-a (link za Booking)
 *   /api/ical/apartment-1.ics?exclude=airbnb  → bez rezervacija sa Airbnb-a (link za Airbnb)
 */

export const revalidate = 900;

export function generateStaticParams() {
  return apartments.map((a) => ({ file: `${a.slug}.ics` }));
}

function icsDate(date: string) {
  return date.replace(/-/g, "");
}

function escapeText(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

export async function GET(request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const slug = file.replace(/\.ics$/i, "");
  const apt = getApartmentBySlug(slug);
  if (!apt) return new Response("Not found", { status: 404 });

  const exclude = (new URL(request.url).searchParams.get("exclude") ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((s): s is CalendarSource => (CALENDAR_SOURCES as readonly string[]).includes(s));

  const ranges = await fetchBlockedDates(slug, { exclude });
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Apartmani LUX//Kalendar//SR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeText(`Apartmani LUX - ${apt.name}`)}`,
    ...ranges.flatMap((r) => [
      "BEGIN:VEVENT",
      `UID:${slug}-${r.source}-${icsDate(r.start)}-${icsDate(r.end)}@apartmani-lux`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDate(r.start)}`,
      `DTEND;VALUE=DATE:${icsDate(r.end)}`,
      `SUMMARY:${escapeText(`Zauzeto (${r.source})`)}`,
      "TRANSP:OPAQUE",
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ];

  return new Response(lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `inline; filename="${slug}.ics"`,
    },
  });
}
