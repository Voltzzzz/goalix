import type {
  Match,
  MatchFeedBucket,
  MatchStatus,
} from "@/features/football/types/domain";
import { isToday, isTomorrow } from "@/features/football/utils/dates";

export function normalizeMatchStatus(status: string): MatchStatus {
  const normalized = status.toUpperCase();

  switch (normalized) {
    case "1H":
    case "2H":
    case "IN_PLAY":
    case "IN PROGRESS":
    case "LIVE":
      return "LIVE";
    case "PAUSED":
    case "HALF_TIME":
    case "HT":
    case "HALF TIME":
      return "HT";
    case "FINISHED":
    case "MATCH FINISHED":
    case "AFTER ET":
    case "AFTER PENALTIES":
    case "FT":
      return "FT";
    case "TIMED":
    case "SCHEDULED":
    case "NOT STARTED":
      return "NS";
    case "POSTPONED":
      return "POSTPONED";
    case "CANCELLED":
      return "CANCELLED";
    case "SUSPENDED":
      return "SUSPENDED";
    default:
      return "NS";
  }
}

export function extractMatchMinute(status: string) {
  const match = status.match(/(\d{1,3})\s*'/);
  return match ? Number(match[1]) : undefined;
}

export function getMatchStatusLabel(match: Pick<Match, "status" | "minute">) {
  if (match.status === "LIVE" && match.minute) {
    return `${match.minute}'`;
  }

  if (match.status === "HT") {
    return "Intervalo";
  }

  if (match.status === "FT") {
    return "Final";
  }

  if (match.status === "NS") {
    return "Agendado";
  }

  if (match.status === "POSTPONED") {
    return "Adiado";
  }

  if (match.status === "CANCELLED") {
    return "Cancelado";
  }

  return match.status;
}

export function matchBelongsToBucket(match: Match, bucket: MatchFeedBucket) {
  if (bucket === "live") {
    return match.isLive;
  }

  if (bucket === "today") {
    return isToday(match.startTime);
  }

  return isTomorrow(match.startTime);
}

export function sortMatches(matches: Match[]) {
  return [...matches].sort((left, right) => {
    if (left.isLive && !right.isLive) {
      return -1;
    }

    if (!left.isLive && right.isLive) {
      return 1;
    }

    return new Date(left.startTime).getTime() - new Date(right.startTime).getTime();
  });
}
