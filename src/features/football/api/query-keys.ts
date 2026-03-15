export const footballKeys = {
  root: ["football"] as const,
  home: (date: string) => [...footballKeys.root, "home", date] as const,
  featured: (date?: string) => [...footballKeys.root, "featured", date ?? "today"] as const,
  popularCompetitions: () => [...footballKeys.root, "popular-competitions"] as const,
  match: (matchId: string) => [...footballKeys.root, "match", matchId] as const,
  matchTimeline: (matchId: string) =>
    [...footballKeys.root, "match-timeline", matchId] as const,
  matchLineups: (matchId: string) =>
    [...footballKeys.root, "match-lineups", matchId] as const,
  matchStats: (matchId: string) =>
    [...footballKeys.root, "match-stats", matchId] as const,
  competition: (identifier: string) =>
    [...footballKeys.root, "competition", identifier] as const,
  competitionFixtures: (identifier: string) =>
    [...footballKeys.root, "competition-fixtures", identifier] as const,
  competitionMatches: (identifier: string, scope: string) =>
    [...footballKeys.root, "competition-matches", identifier, scope] as const,
  competitionStandings: (identifier: string, season?: string) =>
    [...footballKeys.root, "competition-standings", identifier, season ?? "current"] as const,
  team: (identifier: string) => [...footballKeys.root, "team", identifier] as const,
  teamNextMatches: (identifier: string) =>
    [...footballKeys.root, "team-next-matches", identifier] as const,
  teamLastMatches: (identifier: string) =>
    [...footballKeys.root, "team-last-matches", identifier] as const,
  teamMatches: (identifier: string, scope: string) =>
    [...footballKeys.root, "team-matches", identifier, scope] as const,
  searchTeams: (query: string) => [...footballKeys.root, "search-teams", query] as const,
  search: (query: string) => [...footballKeys.root, "search", query] as const,
};
