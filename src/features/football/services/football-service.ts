import type { FootballProvider } from "@/features/football/providers/football-provider";
import { createFootballProvider } from "@/features/football/providers/provider-factory";
import { MockFootballProvider } from "@/features/football/providers/mock-provider";
import type { ServiceResult } from "@/features/football/types/domain";

const primaryProvider: FootballProvider = createFootballProvider();
const fallbackProvider: FootballProvider = new MockFootballProvider();

async function withFallback<T>(
  run: (provider: FootballProvider) => Promise<T>,
): Promise<ServiceResult<T>> {
  try {
    const data = await run(primaryProvider);
    return {
      data,
      dataSource: primaryProvider.source,
    };
  } catch (error) {
    const fallbackData = await run(fallbackProvider);
    return {
      data: fallbackData,
      dataSource: "mock",
      fallbackReason:
        error instanceof Error ? error.message : "API indisponível. A usar fallback local.",
    };
  }
}

export const footballService = {
  getHomeFeed: (date: string) =>
    withFallback((provider) => provider.getHomeFeed(date)),
  getFeaturedMatches: (date?: string) =>
    withFallback((provider) => provider.getFeaturedMatches(date)),
  getPopularCompetitions: () =>
    withFallback((provider) => provider.getPopularCompetitions()),
  getMatches: (options?: Parameters<FootballProvider["getMatches"]>[0]) =>
    withFallback((provider) => provider.getMatches(options)),
  getMatchById: (matchId: string) =>
    withFallback((provider) => provider.getMatch(matchId)),
  getMatchTimeline: (matchId: string) =>
    withFallback((provider) => provider.getMatchTimeline(matchId)),
  getMatchLineups: (matchId: string) =>
    withFallback((provider) => provider.getMatchLineups(matchId)),
  getMatchStats: (matchId: string) =>
    withFallback((provider) => provider.getMatchStats(matchId)),
  getCompetitionById: (identifier: string) =>
    withFallback((provider) => provider.getCompetition(identifier)),
  getCompetitionFixtures: (identifier: string) =>
    withFallback((provider) => provider.getCompetitionFixtures(identifier)),
  getCompetition: (identifier: string) =>
    withFallback((provider) => provider.getCompetition(identifier)),
  getCompetitionMatches: (identifier: string, scope?: "recent" | "upcoming" | "all") =>
    withFallback((provider) => provider.getCompetitionMatches(identifier, scope)),
  getCompetitionStandings: (identifier: string, season?: string) =>
    withFallback((provider) => provider.getCompetitionStandings(identifier, season)),
  getTeamById: (identifier: string) =>
    withFallback((provider) => provider.getTeam(identifier)),
  getTeam: (identifier: string) =>
    withFallback((provider) => provider.getTeam(identifier)),
  searchTeams: (query: string) =>
    withFallback((provider) => provider.searchTeams(query)),
  getTeamNextMatches: (identifier: string) =>
    withFallback((provider) => provider.getTeamNextMatches(identifier)),
  getTeamLastMatches: (identifier: string) =>
    withFallback((provider) => provider.getTeamLastMatches(identifier)),
  getTeamMatches: (identifier: string, scope?: "recent" | "upcoming" | "all") =>
    withFallback((provider) => provider.getTeamMatches(identifier, scope)),
  search: (query: string) => withFallback((provider) => provider.search(query)),
};
