import type { Locale } from "@/i18n/routing";

export type Month = { year: number; month: number };

// Count both the first and current month of employment in Tehran.
const calendar = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Tehran",
  year: "numeric",
  month: "numeric",
});

export function monthsSince(start: Month, date: Date): number {
  const parts = calendar.formatToParts(date);
  const year = Number(parts.find((item) => item.type === "year")?.value);
  const month = Number(parts.find((item) => item.type === "month")?.value);
  return Math.max(0, (year - start.year) * 12 + month - start.month + 1);
}

export function formatTenure(months: number, locale: Locale): string {
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  if (locale === "fa") {
    return [
      years && years.toLocaleString("fa-IR") + " سال",
      remainder && remainder.toLocaleString("fa-IR") + " ماه",
    ]
      .filter(Boolean)
      .join(" و ");
  }
  return [
    years && years + (years === 1 ? " year" : " years"),
    remainder && remainder + (remainder === 1 ? " month" : " months"),
  ]
    .filter(Boolean)
    .join(" and ");
}
