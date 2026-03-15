import type {
  TheSportsDbLeagueDetails,
  TheSportsDbStandingsResponse,
} from "@/features/football/types/api";
import type { Competition, FormResult, StandingsTable } from "@/features/football/types/domain";
import { mapApiCompetitionToDomain } from "@/features/football/mappers/competition.mapper";
import { buildTeamSlug } from "@/features/football/utils/slug";

function parseForm(form?: string | null): FormResult[] {
  return (form ?? "")
    .trim()
    .split("")
    .map((value) => value.toUpperCase())
    .filter((value): value is FormResult => value === "W" || value === "D" || value === "L");
}

function toNumber(value?: string | null) {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function mapApiStandingsToDomain(
  input: TheSportsDbStandingsResponse,
  competitionDetails?: TheSportsDbLeagueDetails | null,
) {
  const firstRow = input.table?.[0];

  const competition: Competition =
    competitionDetails
      ? mapApiCompetitionToDomain(competitionDetails)
      : {
          id: firstRow?.idLeague ?? "standings",
          code: firstRow?.idLeague ?? "standings",
          slug: firstRow?.idLeague ?? "standings",
          name: firstRow?.strLeague ?? "Classificação",
          shortName: firstRow?.strLeague ?? "Classificação",
          country: "Internacional",
          type: "league",
          seasonLabel: firstRow?.strSeason ?? "2025/26",
        };

  return [
    {
      id: `${competition.id}-table`,
      title: "Classificação",
      competition,
      rows: (input.table ?? []).map((row) => ({
        position: toNumber(row.intRank),
        team: {
          id: row.idTeam,
          slug: buildTeamSlug(row.strTeam, row.idTeam),
          name: row.strTeam,
          shortName: row.strTeam,
          code: row.strTeam.slice(0, 3).toUpperCase(),
          country: competition.country,
          crestUrl: row.strBadge ?? undefined,
          standingSummary: {
            competitionCode: competition.code,
            position: toNumber(row.intRank),
            points: toNumber(row.intPoints),
          },
        },
        played: toNumber(row.intPlayed),
        won: toNumber(row.intWin),
        drawn: toNumber(row.intDraw),
        lost: toNumber(row.intLoss),
        goalsFor: toNumber(row.intGoalsFor),
        goalsAgainst: toNumber(row.intGoalsAgainst),
        goalDifference: toNumber(row.intGoalDifference),
        points: toNumber(row.intPoints),
        form: parseForm(row.strForm),
      })),
    } satisfies StandingsTable,
  ];
}
