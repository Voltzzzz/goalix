import type { FootballProvider } from "@/features/football/providers/football-provider";
import {
  getMockCompetition,
  getMockHomePageData,
  getMockMatch,
  getMockSearchResults,
  getMockTeam,
  mockMatches,
  mockStandings,
  mockTeams,
} from "@/features/football/mock/mock-data";
import type {
  Match,
  MatchEvent,
  MatchFeedBucket,
  MatchLineups,
  MatchScope,
  MatchStats,
} from "@/features/football/types/domain";
import { matchBelongsToBucket, sortMatches } from "@/features/football/utils/match-status";

function filterByScope(matches: Match[], scope: MatchScope = "all") {
  const now = Date.now();

  if (scope === "upcoming") {
    return matches.filter((match) => new Date(match.startTime).getTime() >= now);
  }

  if (scope === "recent") {
    return matches.filter((match) => new Date(match.startTime).getTime() <= now);
  }

  return matches;
}

function filterMatches(bucket?: MatchFeedBucket, competition?: string, team?: string) {
  return sortMatches(
    mockMatches.filter((match) => {
      if (bucket && !matchBelongsToBucket(match, bucket)) {
        return false;
      }

      if (
        competition &&
        match.competition.id !== competition &&
        match.competition.code.toLowerCase() !== competition.toLowerCase() &&
        match.competition.slug !== competition.toLowerCase()
      ) {
        return false;
      }

      if (
        team &&
        match.homeTeam.id !== team &&
        match.awayTeam.id !== team &&
        match.homeTeam.slug !== team.toLowerCase() &&
        match.awayTeam.slug !== team.toLowerCase()
      ) {
        return false;
      }

      return true;
    }),
  );
}

export class MockFootballProvider implements FootballProvider {
  readonly source = "mock" as const;

  async getHomeFeed() {
    return getMockHomePageData();
  }

  async getFeaturedMatches() {
    return getMockHomePageData().featuredMatches;
  }

  async getPopularCompetitions() {
    return getMockHomePageData().popularCompetitions;
  }

  async getMatches(options?: {
    bucket?: MatchFeedBucket;
    date?: string;
    competition?: string;
    team?: string;
    limit?: number;
  }) {
    const matches = filterMatches(options?.bucket, options?.competition, options?.team);
    return options?.limit ? matches.slice(0, options.limit) : matches;
  }

  async getMatch(matchId: string) {
    return getMockMatch(matchId);
  }

  async getMatchTimeline(matchId: string): Promise<MatchEvent[]> {
    return getMockMatch(matchId)?.events ?? [];
  }

  async getMatchLineups(matchId: string): Promise<MatchLineups | null> {
    const match = getMockMatch(matchId);

    if (!match) {
      return null;
    }

    const buildPlayers = (
      teamId: string,
      teamName: string,
      isHomeTeam: boolean,
    ) =>
      Array.from({ length: 11 }).map((_, index) => ({
        id: `${teamId}-${index + 1}`,
        teamId,
        teamName,
        playerName: `${teamName} ${index + 1}`,
        position:
          index === 0
            ? "Goalkeeper"
            : index < 4
              ? "Defender"
              : index < 7
                ? "Midfielder"
                : "Forward",
        squadNumber: index + 1,
        isStarter: true,
        isHomeTeam,
      }));

    return {
      home: buildPlayers(match.homeTeam.id, match.homeTeam.shortName, true),
      away: buildPlayers(match.awayTeam.id, match.awayTeam.shortName, false),
    };
  }

  async getMatchStats(matchId: string): Promise<MatchStats[]> {
    return getMockMatch(matchId)?.stats ?? [];
  }

  async getCompetition(identifier: string) {
    return getMockCompetition(identifier);
  }

  async getCompetitionFixtures(identifier: string) {
    return filterMatches(undefined, identifier);
  }

  async getCompetitionMatches(identifier: string, scope: MatchScope = "all") {
    return filterByScope(filterMatches(undefined, identifier), scope);
  }

  async getCompetitionStandings(identifier: string) {
    return mockStandings.filter((table) => {
      const normalized = identifier.toLowerCase();
      return (
        table.competition.id === identifier ||
        table.competition.code.toLowerCase() === normalized ||
        table.competition.slug === normalized
      );
    });
  }

  async getTeam(identifier: string) {
    return getMockTeam(identifier);
  }

  async searchTeams(query: string) {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return mockTeams.slice(0, 8);
    }

    return mockTeams.filter(
      (team) =>
        team.name.toLowerCase().includes(normalized) ||
        team.shortName.toLowerCase().includes(normalized),
    );
  }

  async getTeamNextMatches(identifier: string) {
    return filterMatches(undefined, undefined, identifier).filter(
      (match) => new Date(match.startTime).getTime() >= Date.now(),
    );
  }

  async getTeamLastMatches(identifier: string) {
    return filterMatches(undefined, undefined, identifier).filter(
      (match) => new Date(match.startTime).getTime() < Date.now(),
    );
  }

  async getTeamMatches(identifier: string, scope: MatchScope = "all") {
    return filterByScope(filterMatches(undefined, undefined, identifier), scope);
  }

  async search(query: string) {
    if (!query.trim()) {
      return getMockSearchResults("premier");
    }

    return getMockSearchResults(query);
  }
}
