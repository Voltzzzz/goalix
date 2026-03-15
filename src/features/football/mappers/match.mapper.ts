import type {
  TheSportsDbEvent,
  TheSportsDbEventStat,
  TheSportsDbLineupPlayer,
  TheSportsDbTimelineEvent,
} from "@/features/football/types/api";
import type {
  Match,
  MatchEvent,
  MatchEventType,
  MatchLineupPlayer,
  MatchLineups,
  MatchStats,
  MatchStatus,
} from "@/features/football/types/domain";
import { mapEventCompetitionToDomain } from "@/features/football/mappers/competition.mapper";
import { mapEventTeamToDomain } from "@/features/football/mappers/team.mapper";
import {
  extractMatchMinute,
  normalizeMatchStatus,
} from "@/features/football/utils/match-status";

function toNumber(value?: string | number | null) {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function parseTimestamp(input: TheSportsDbEvent) {
  if (input.strTimestamp) {
    return new Date(input.strTimestamp).toISOString();
  }

  if (input.dateEvent && input.strTime) {
    return new Date(`${input.dateEvent}T${input.strTime}`).toISOString();
  }

  if (input.dateEvent) {
    return new Date(`${input.dateEvent}T00:00:00`).toISOString();
  }

  return new Date().toISOString();
}

function resolveStatus(
  input: TheSportsDbEvent,
  forceStatus?: MatchStatus,
): { status: MatchStatus; minute?: number } {
  if (forceStatus) {
    return { status: forceStatus };
  }

  if (input.strPostponed === "yes") {
    return { status: "POSTPONED" };
  }

  const rawStatus = input.strStatus ?? "";
  return {
    status: normalizeMatchStatus(rawStatus),
    minute: extractMatchMinute(rawStatus),
  };
}

function mapTimelineType(value: string): MatchEventType {
  const normalized = value.toLowerCase();

  if (normalized.includes("goal")) {
    return "goal";
  }

  if (normalized.includes("yellow")) {
    return "card-yellow";
  }

  if (normalized.includes("red")) {
    return "card-red";
  }

  if (normalized.includes("subst")) {
    return "substitution";
  }

  if (normalized.includes("var")) {
    return "var";
  }

  return "period";
}

export function mapApiTimelineToDomain(input: TheSportsDbTimelineEvent[]) {
  return input
    .map(
      (event) =>
        ({
          id: event.idTimeline,
          type: mapTimelineType(event.strTimeline),
          minute: toNumber(event.intTime),
          teamId: event.idTeam ?? undefined,
          isHomeTeam: event.strHome === "Yes",
          playerName: event.strPlayer ?? "Evento",
          secondaryText:
            event.strAssist && event.strAssist !== "NULL"
              ? event.strAssist
              : event.strTimelineDetail ?? undefined,
        }) satisfies MatchEvent,
    )
    .sort((left, right) => left.minute - right.minute);
}

export function mapApiEventStatsToDomain(input: TheSportsDbEventStat[]) {
  return input.map(
    (stat) =>
      ({
        label: stat.strStat,
        home: toNumber(stat.intHome),
        away: toNumber(stat.intAway),
      }) satisfies MatchStats,
  );
}

export function mapApiLineupsToDomain(input: TheSportsDbLineupPlayer[]) {
  const players = input.map(
    (player) =>
      ({
        id: player.idPlayer ?? player.idLineup,
        teamId: player.idTeam ?? "unknown-team",
        teamName: player.strTeam ?? "Team",
        playerName: player.strPlayer ?? "Jogador",
        position: player.strPosition ?? undefined,
        squadNumber: toNumber(player.intSquadNumber) || undefined,
        isStarter: player.strSubstitute !== "Yes",
        isHomeTeam: player.strHome === "Yes",
        imageUrl: player.strRender ?? player.strCutout ?? player.strThumb ?? undefined,
      }) satisfies MatchLineupPlayer,
  );

  return {
    home: players.filter((player) => player.isHomeTeam),
    away: players.filter((player) => !player.isHomeTeam),
  } satisfies MatchLineups;
}

export function mapApiMatchToDomain(
  input: TheSportsDbEvent,
  options?: {
    forceStatus?: MatchStatus;
    events?: MatchEvent[];
    stats?: MatchStats[];
  },
) {
  const state = resolveStatus(input, options?.forceStatus);

  return {
    id: input.idEvent,
    competition: mapEventCompetitionToDomain(input),
    homeTeam: mapEventTeamToDomain(input, "home"),
    awayTeam: mapEventTeamToDomain(input, "away"),
    startTime: parseTimestamp(input),
    status: state.status,
    homeScore: toNumber(input.intHomeScore),
    awayScore: toNumber(input.intAwayScore),
    minute: state.minute,
    venue: input.strVenue ?? undefined,
    round: input.intRound ? `Ronda ${input.intRound}` : undefined,
    isLive: state.status === "LIVE" || state.status === "HT",
    events: options?.events ?? [],
    stats: options?.stats ?? [],
  } satisfies Match;
}
