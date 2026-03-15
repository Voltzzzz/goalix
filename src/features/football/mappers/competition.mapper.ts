import {
  getGoalixCompetitionPreset,
} from "@/features/football/config/thesportsdb-competitions";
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
  const preset = getGoalixCompetitionPreset(input.idLeague);
  const code = preset?.code ?? input.idLeague;
  const name = preset?.name ?? input.strLeague;
  const shortName = preset?.shortName ?? name;
  const country =
    preset?.country ??
    ("strCountry" in input ? inferCountry(input) : "Internacional");

  return {
    id: input.idLeague,
    code,
    slug: buildCompetitionSlug(name, input.idLeague),
    name,
    shortName,
    country,
    emblemUrl: "strBadge" in input ? input.strBadge ?? undefined : undefined,
    type:
      "idCup" in input
        ? inferCompetitionType(name, input.idCup)
        : inferCompetitionType(name),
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
  const preset = getGoalixCompetitionPreset(input.idLeague);
  const name = preset?.name ?? input.strLeague;

  return {
    id: input.idLeague,
    code: preset?.code ?? input.idLeague,
    slug: buildCompetitionSlug(name, input.idLeague),
    name,
    shortName: preset?.shortName ?? name,
    country: preset?.country ?? inferCountry(input),
    emblemUrl: input.strLeagueBadge ?? undefined,
    type: inferCompetitionType(name),
    seasonLabel: formatSeasonLabel(input.strSeason),
    currentRound: input.intRound ? `Ronda ${input.intRound}` : undefined,
  } satisfies Competition;
}
