import type {
  Competition,
  HomePageData,
  Match,
  MatchEvent,
  MatchFeedBucket,
  MatchLineups,
  MatchScope,
  MatchStats,
  SearchResult,
  StandingsTable,
  Team,
} from "@/features/football/types/domain";

export interface FootballProvider {
  readonly source: "mock" | "thesportsdb";
  getHomeFeed(date: string): Promise<HomePageData>;
  getFeaturedMatches(date?: string): Promise<Match[]>;
  getPopularCompetitions(): Promise<Competition[]>;
  getMatches(options?: {
    bucket?: MatchFeedBucket;
    date?: string;
    competition?: string;
    team?: string;
    limit?: number;
  }): Promise<Match[]>;
  getMatch(matchId: string): Promise<Match | null>;
  getMatchTimeline(matchId: string): Promise<MatchEvent[]>;
  getMatchLineups(matchId: string): Promise<MatchLineups | null>;
  getMatchStats(matchId: string): Promise<MatchStats[]>;
  getCompetition(identifier: string): Promise<Competition | null>;
  getCompetitionFixtures(identifier: string): Promise<Match[]>;
  getCompetitionMatches(
    identifier: string,
    scope?: MatchScope,
  ): Promise<Match[]>;
  getCompetitionStandings(
    identifier: string,
    season?: string,
  ): Promise<StandingsTable[]>;
  getTeam(identifier: string): Promise<Team | null>;
  searchTeams(query: string): Promise<Team[]>;
  getTeamNextMatches(identifier: string): Promise<Match[]>;
  getTeamLastMatches(identifier: string): Promise<Match[]>;
  getTeamMatches(identifier: string, scope?: MatchScope): Promise<Match[]>;
  search(query: string): Promise<SearchResult[]>;
}
