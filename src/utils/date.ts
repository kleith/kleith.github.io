import { differenceInMonths, differenceInYears, format, parse, startOfMonth } from "date-fns";
import { enUS, es } from "date-fns/locale";

export function formatWorkDate(date: string, language: string): string {
  const locale = language.startsWith("es") ? es : enUS;
  const formattedDate = format(parse(date, "MM-yyyy", new Date(2000, 0, 1)), "MMM yyyy", {
    locale,
  });

  return formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
}

export function diffYears(startDate: Date, endDate: Date): number {
  const years = differenceInYears(endDate, startDate);

  return years;
}

export function getWorkDuration(
  startDate: string,
  endDate?: string,
  now: Date = new Date(),
): { years: number; months: number } {
  const referenceDate = new Date(2000, 0, 1);
  const start = parse(startDate, "MM-yyyy", referenceDate);
  const end = endDate ? parse(endDate, "MM-yyyy", referenceDate) : startOfMonth(now);
  const totalMonths = differenceInMonths(end, start);

  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
  };
}
