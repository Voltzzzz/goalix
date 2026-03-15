import { queryOptions } from "@tanstack/react-query";

import { footballKeys } from "@/features/football/api/query-keys";
import { footballService } from "@/features/football/services/football-service";

export const footballQueries = {
  home: (date: string) =>
    queryOptions({
      queryKey: footballKeys.home(date),
      queryFn: () => footballService.getHomeFeed(date),
      enabled: Boolean(date),
    }),
  featured: (date?: string) =>
    queryOptions({
      queryKey: footballKeys.featured(date),
      queryFn: () => footballService.getFeaturedMatches(date),
    }),
  popularCompetitions: () =>
    queryOptions({
      queryKey: footballKeys.popularCompetitions(),
      queryFn: footballService.getPopularCompetitions,
    }),
  match: (matchId: string) =>
    queryOptions({
      queryKey: footballKeys.match(matchId),
      queryFn: () => footballService.getMatchById(matchId),
      enabled: Boolean(matchId),
    }),
  matchTimeline: (matchId: string) =>
    queryOptions({
      queryKey: footballKeys.matchTimeline(matchId),
      queryFn: () => footballService.getMatchTimeline(matchId),
      enabled: Boolean(matchId),
    }),
  matchLineups: (matchId: string) =>
    queryOptions({
      queryKey: footballKeys.matchLineups(matchId),
      queryFn: () => footballService.getMatchLineups(matchId),
      enabled: Boolean(matchId),
    }),
  matchStats: (matchId: string) =>
    queryOptions({
      queryKey: footballKeys.matchStats(matchId),
      queryFn: () => footballService.getMatchStats(matchId),
      enabled: Boolean(matchId),
    }),
  competition: (identifier: string) =>
    queryOptions({
      queryKey: footballKeys.competition(identifier),
      queryFn: () => footballService.getCompetitionById(identifier),
      enabled: Boolean(identifier),
    }),
  competitionFixtures: (identifier: string) =>
    queryOptions({
      queryKey: footballKeys.competitionFixtures(identifier),
      queryFn: () => footballService.getCompetitionFixtures(identifier),
      enabled: Boolean(identifier),
    }),
  competitionMatches: (
    identifier: string,
    scope: "recent" | "upcoming" | "all" = "all",
  ) =>
    queryOptions({
      queryKey: footballKeys.competitionMatches(identifier, scope),
      queryFn: () => footballService.getCompetitionMatches(identifier, scope),
      enabled: Boolean(identifier),
    }),
  competitionStandings: (identifier: string, season?: string) =>
    queryOptions({
      queryKey: footballKeys.competitionStandings(identifier, season),
      queryFn: () => footballService.getCompetitionStandings(identifier, season),
      enabled: Boolean(identifier),
    }),
  team: (identifier: string) =>
    queryOptions({
      queryKey: footballKeys.team(identifier),
      queryFn: () => footballService.getTeamById(identifier),
      enabled: Boolean(identifier),
    }),
  teamNextMatches: (identifier: string) =>
    queryOptions({
      queryKey: footballKeys.teamNextMatches(identifier),
      queryFn: () => footballService.getTeamNextMatches(identifier),
      enabled: Boolean(identifier),
    }),
  teamLastMatches: (identifier: string) =>
    queryOptions({
      queryKey: footballKeys.teamLastMatches(identifier),
      queryFn: () => footballService.getTeamLastMatches(identifier),
      enabled: Boolean(identifier),
    }),
  teamMatches: (
    identifier: string,
    scope: "recent" | "upcoming" | "all" = "all",
  ) =>
    queryOptions({
      queryKey: footballKeys.teamMatches(identifier, scope),
      queryFn: () => footballService.getTeamMatches(identifier, scope),
      enabled: Boolean(identifier),
    }),
  searchTeams: (query: string) =>
    queryOptions({
      queryKey: footballKeys.searchTeams(query),
      queryFn: () => footballService.searchTeams(query),
      enabled: query.trim().length >= 2,
    }),
  search: (query: string) =>
    queryOptions({
      queryKey: footballKeys.search(query),
      queryFn: () => footballService.search(query),
      enabled: query.trim().length >= 2,
    }),
};
