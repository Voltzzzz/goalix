import type { TheSportsDbEvent, TheSportsDbTeam } from "@/features/football/types/api";
import type { Team, TeamForm } from "@/features/football/types/domain";
import { buildTeamSlug } from "@/features/football/utils/slug";

function toTeamCode(name: string, shortName?: string | null) {
  if (shortName?.trim()) {
    return shortName.trim().slice(0, 3).toUpperCase();
  }

  return name
    .split(" ")
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 3)
    .toUpperCase();
}

export function mapApiTeamToDomain(
  input: TheSportsDbTeam,
  options?: {
    form?: TeamForm;
    standingSummary?: Team["standingSummary"];
  },
) {
  return {
    id: input.idTeam,
    slug: buildTeamSlug(input.strTeam, input.idTeam),
    name: input.strTeam,
    shortName: input.strTeamShort?.trim() || input.strTeam,
    code: toTeamCode(input.strTeam, input.strTeamShort),
    country: input.strCountry?.trim() || "Internacional",
    crestUrl: input.strBadge ?? undefined,
    bannerUrl: input.strBanner ?? undefined,
    description: input.strDescriptionPT ?? input.strDescriptionEN ?? undefined,
    leagueId: input.idLeague ?? undefined,
    leagueName: input.strLeague ?? undefined,
    stadium: input.strStadium ?? undefined,
    coach: undefined,
    form: options?.form,
    standingSummary: options?.standingSummary,
  } satisfies Team;
}

export function mapEventTeamToDomain(
  input: TheSportsDbEvent,
  side: "home" | "away",
): Team {
  const isHome = side === "home";
  const id = isHome ? input.idHomeTeam : input.idAwayTeam;
  const name = isHome ? input.strHomeTeam : input.strAwayTeam;
  const crestUrl = isHome ? input.strHomeTeamBadge : input.strAwayTeamBadge;

  return {
    id: id ?? `${side}-${input.idEvent}`,
    slug: buildTeamSlug(name, id ?? `${side}-${input.idEvent}`),
    name,
    shortName: name,
    code: toTeamCode(name),
    country: input.strCountry?.trim() || "Internacional",
    crestUrl: crestUrl ?? undefined,
  } satisfies Team;
}
