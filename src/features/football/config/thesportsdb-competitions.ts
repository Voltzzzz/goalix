import type { Competition } from "@/features/football/types/domain";
import { buildCompetitionSlug } from "@/features/football/utils/slug";

export interface GoalixCompetitionPreset {
  id: string;
  code: string;
  name: string;
  shortName: string;
  country: string;
}

export const goalixCompetitionPresets: GoalixCompetitionPreset[] = [
  {
    id: "4328",
    code: "EPL",
    name: "Premier League",
    shortName: "Premier League",
    country: "England",
  },
  {
    id: "4331",
    code: "BUN",
    name: "Bundesliga",
    shortName: "Bundesliga",
    country: "Germany",
  },
  {
    id: "4332",
    code: "SA",
    name: "Serie A",
    shortName: "Serie A",
    country: "Italy",
  },
  {
    id: "4334",
    code: "L1",
    name: "Ligue 1",
    shortName: "Ligue 1",
    country: "France",
  },
  {
    id: "4335",
    code: "LL",
    name: "La Liga",
    shortName: "La Liga",
    country: "Spain",
  },
  {
    id: "4344",
    code: "LP",
    name: "Primeira Liga",
    shortName: "Primeira Liga",
    country: "Portugal",
  },
  {
    id: "4480",
    code: "UCL",
    name: "UEFA Champions League",
    shortName: "Champions League",
    country: "Europe",
  },
  {
    id: "4481",
    code: "UEL",
    name: "UEFA Europa League",
    shortName: "Europa League",
    country: "Europe",
  },
];

const presetsById = new Map(
  goalixCompetitionPresets.map((competition) => [competition.id, competition]),
);

export const goalixCompetitionIds = goalixCompetitionPresets.map(
  (competition) => competition.id,
);

export const goalixCompetitionCountries = Array.from(
  new Set(goalixCompetitionPresets.map((competition) => competition.country)),
);

export function getGoalixCompetitionPreset(identifier?: string | null) {
  if (!identifier) {
    return null;
  }

  return presetsById.get(identifier) ?? null;
}

export function isGoalixCompetitionId(identifier?: string | null) {
  return Boolean(identifier && presetsById.has(identifier));
}

export function sortByGoalixCompetitionOrder<T>(
  items: T[],
  getIdentifier: (item: T) => string,
) {
  return [...items].sort((left, right) => {
    const leftIndex = goalixCompetitionIds.indexOf(getIdentifier(left));
    const rightIndex = goalixCompetitionIds.indexOf(getIdentifier(right));

    if (leftIndex === -1 && rightIndex === -1) {
      return 0;
    }

    if (leftIndex === -1) {
      return 1;
    }

    if (rightIndex === -1) {
      return -1;
    }

    return leftIndex - rightIndex;
  });
}

export function mapGoalixCompetitionPresetToDomain(
  preset: GoalixCompetitionPreset,
): Competition {
  return {
    id: preset.id,
    code: preset.code,
    slug: buildCompetitionSlug(preset.name, preset.id),
    name: preset.name,
    shortName: preset.shortName,
    country: preset.country,
    type: preset.code === "UCL" || preset.code === "UEL" ? "cup" : "league",
    seasonLabel: "2025/26",
  };
}
