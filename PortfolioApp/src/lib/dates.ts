import type { DateRange, Locale } from "@/types/content";

const months = {
  tr: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
};

type Parts = { year: number; month?: number; day?: number };

function parse(value: string): Parts {
  const [year, month, day] = value.split("-").map(Number);
  return { year, month, day };
}

function single({ year, month, day }: Parts, locale: Locale) {
  if (!month) return String(year);
  const name = months[locale][month - 1];
  if (!day) return `${name} ${year}`;
  return locale === "tr" ? `${day} ${name} ${year}` : `${name} ${day}, ${year}`;
}

export function formatDate(date: DateRange, locale: Locale) {
  const start = parse(date.start);
  if (!date.end) return single(start, locale);

  const end = parse(date.end);
  const sameYear = start.year === end.year;
  const sameMonth = sameYear && start.month === end.month;

  if (start.day && end.day && sameMonth) {
    const name = months[locale][(start.month ?? 1) - 1];
    return locale === "tr" ? `${start.day}-${end.day} ${name} ${start.year}` : `${name} ${start.day}-${end.day}, ${start.year}`;
  }

  if (sameYear && start.month) {
    const name = months[locale][start.month - 1];
    const head = !start.day ? name : locale === "tr" ? `${start.day} ${name}` : `${name} ${start.day}`;
    return `${head} – ${single(end, locale)}`;
  }

  return `${single(start, locale)} – ${single(end, locale)}`;
}

function sortKey(value: string) {
  if (value.length === 4) return `${value}-12-31`;
  if (value.length === 7) return `${value}-31`;
  return value;
}

/** Sort comparator: newest first. Month- or year-only dates count as the end of that period. */
export function byNewest<T extends { date: DateRange }>(a: T, b: T) {
  const aEnd = sortKey(a.date.end ?? a.date.start);
  const bEnd = sortKey(b.date.end ?? b.date.start);
  return bEnd.localeCompare(aEnd) || sortKey(b.date.start).localeCompare(sortKey(a.date.start));
}
