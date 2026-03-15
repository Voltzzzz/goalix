import type {
  TheSportsDbEvent,
  TheSportsDbLeagueDetails,
  TheSportsDbLeagueSummary,
} from "@/features/football/types/api";
import type { Competition } from "@/features/football/types/domain";
import { buildCompetitionSlug } from "@/features/football/utils/slug";

function formatSeasonLabel(value?: string | null) {
  if (!value) {
    return "2025/26";
  }

  if (/^\d{4}-\d{4}$/.test(value)) {
    const [start, end] = value.split("-");
    return `${start}/${end.slice(-2)}`;
  }

  return value;
}

function inferCompetitionType(
  name: string,
  cupFlag?: string | null,
): Competition["type"] {
  if (cupFlag === "1") {
    return "cup";
  }

  const normalized = name.toLowerCase();
  return normalized.includes("cup") || normalized.includes("champions")
    ? "cup"
    : "league";
}

function inferCountry(
  input:
    | Pick<TheSportsDbLeagueDetails, "strCountry">
    | Pick<TheSportsDbEvent, "strCountry">
    | null
    | undefined,
) {
  return input?.strCountry?.trim() || "Internacional";
}

function mapLeague(input: TheSportsDbLeagueDetails | TheSportsDbLeagueSummary) {
  const code = input.idLeague;

  return {
    id: input.idLeague,
    code,
    slug: buildCompetitionSlug(input.strLeague, code),
    name: input.strLeague,
    shortName: input.strLeague,
    country: "strCountry" in input ? inferCountry(input) : "Internacional",
    emblemUrl: "strBadge" in input ? input.strBadge ?? undefined : undefined,
    type:
      "idCup" in input
        ? inferCompetitionType(input.strLeague, input.idCup)
        : inferCompetitionType(input.strLeague),
    seasonLabel:
      "strCurrentSeason" in input ? formatSeasonLabel(input.strCurrentSeason) : "2025/26",
    currentRound: undefined,
  } satisfies Competition;
}

export function mapApiCompetitionToDomain(
  input: TheSportsDbLeagueDetails | TheSportsDbLeagueSummary,
) {
  return mapLeague(input);
}

export function mapEventCompetitionToDomain(input: TheSportsDbEvent) {
  return {
    id: input.idLeague,
    code: input.idLeague,
    slug: buildCompetitionSlug(input.strLeague, input.idLeague),
    name: input.strLeague,
    shortName: input.strLeague,
    country: inferCountry(input),
    emblemUrl: input.strLeagueBadge ?? undefined,
    type: inferCompetitionType(input.strLeague),
    seasonLabel: formatSeasonLabel(input.strSeason),
    currentRound: input.intRound ? `Ronda ${input.intRound}` : undefined,
  } satisfies Competition;
}
