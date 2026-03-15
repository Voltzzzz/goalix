import type { MatchFeedBucket } from "@/features/football/types/domain";

const locale = "pt-PT";

function startOfDay(date: Date) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

function endOfDay(date: Date) {
  const next = new Date(date);
  next.setHours(23, 59, 59, 999);
  return next;
}

export function getDateRangeForBucket(bucket: MatchFeedBucket) {
  const today = startOfDay(new Date());
  const target = new Date(today);

  if (bucket === "tomorrow") {
    target.setDate(target.getDate() + 1);
  }

  return {
    from: startOfDay(target),
    to: endOfDay(target),
  };
}

export function isToday(dateString: string) {
  const date = new Date(dateString);
  const { from, to } = getDateRangeForBucket("today");
  return date >= from && date <= to;
}

export function isTomorrow(dateString: string) {
  const date = new Date(dateString);
  const { from, to } = getDateRangeForBucket("tomorrow");
  return date >= from && date <= to;
}

export function formatMatchDate(dateString: string) {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    weekday: "short",
  }).format(new Date(dateString));
}

export function formatKickoffTime(dateString: string) {
  return new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(dateString));
}

export function formatLongDate(dateString: string) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "full",
    timeStyle: "short",
  }).format(new Date(dateString));
}

export function toFootballApiDate(date: Date) {
  return date.toISOString().slice(0, 10);
}
