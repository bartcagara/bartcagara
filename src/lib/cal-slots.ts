import { CAL_EVENT_TYPE_ID } from "@/lib/cal";

/**
 * The open times for the Restart Audit, read from Cal.com's public API (the same
 * times Cal.com's own calendar shows; no key). TimePicker draws them.
 */
const SLOTS_URL = "https://api.cal.com/v2/slots";
const API_VERSION = "2024-09-04";
const DAYS_AHEAD = 60;
const TIMEOUT_MS = 6000;

export const TIMES_SHOWN = 6;

export interface DayOfTimes {
  /** 2026-12-21, in the visitor's time zone. */
  key: string;
  /** ISO start times, earliest first. */
  times: string[];
}

/** Every open start time in the next 60 days, earliest first. Throws when Cal.com can't be read. */
export async function fetchOpenTimes(now = new Date()): Promise<string[]> {
  const end = new Date(now.getTime() + DAYS_AHEAD * 86_400_000);
  const query = new URLSearchParams({
    eventTypeId: String(CAL_EVENT_TYPE_ID),
    start: now.toISOString(),
    end: end.toISOString(),
    timeZone: "UTC",
  });
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${SLOTS_URL}?${query}`, {
      headers: { "cal-api-version": API_VERSION },
      signal: abort.signal,
    });
    if (!response.ok) throw new Error(`Cal.com times: ${response.status}`);
    const body = (await response.json()) as { data: Record<string, { start: string }[]> };
    const times = Object.values(body.data)
      .flat()
      .map((slot) => new Date(slot.start).toISOString());
    if (times.length === 0) throw new Error("Cal.com times: none open");
    return times.sort();
  } finally {
    clearTimeout(timer);
  }
}

/** Groups start times into the days they fall on in `timeZone`. */
export function groupByDay(times: string[], timeZone: string): DayOfTimes[] {
  const dayOf = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
  const days = new Map<string, string[]>();
  for (const time of times) {
    const key = dayOf.format(new Date(time));
    days.set(key, [...(days.get(key) ?? []), time]);
  }
  return [...days].map(([key, dayTimes]) => ({ key, times: dayTimes }));
}

/**
 * The few times a day shows first: whole and half hours, spread from the first
 * to the last; on a day with too few, the latest quarter hours fill up (later suits US men).
 */
export function pickTimes(times: string[], count = TIMES_SHOWN): string[] {
  if (times.length <= count) return times;
  const round = times.filter((time) => new Date(time).getUTCMinutes() % 30 === 0);
  if (round.length >= count) {
    return Array.from({ length: count }, (_, i) => round[Math.round((i * (round.length - 1)) / (count - 1))]);
  }
  const fill = times.filter((time) => !round.includes(time)).slice(round.length - count);
  return [...round, ...fill].sort();
}
