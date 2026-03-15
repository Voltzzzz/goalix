export type DataSource = "mock" | "thesportsdb";

export type MatchStatus =
  | "NS"
  | "LIVE"
  | "HT"
  | "FT"
  | "POSTPONED"
  | "CANCELLED"
  | "SUSPENDED";

export type MatchEventType =
  | "goal"
  | "card-yellow"
  | "card-red"
  | "substitution"
  | "period"
  | "var";

export type FormResult = "W" | "D" | "L";

export type MatchFeedBucket = "live" | "today" | "tomorrow";
export type HomeFeedTab = MatchFeedBucket | "favorites";
export type MatchScope = "recent" | "upcoming" | "all";

export interface Competition {
  id: string;
  code: string;
  slug: string;
  name: string;
  shortName: string;
  country: string;
  emblemUrl?: string;
  type: "league" | "cup";
  seasonLabel: string;
  currentRound?: string;
}

export interface TeamForm {
  streakLabel: string;
  results: FormResult[];
}

export interface Team {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  code: string;
  country: string;
  crestUrl?: string;
  bannerUrl?: string;
  description?: string;
  leagueId?: string;
  leagueName?: string;
  stadium?: string;
  coach?: string;
  form?: TeamForm;
  standingSummary?: {
    competitionCode: string;
    position: number;
    points: number;
  };
}

export interface MatchEvent {
  id: string;
  type: MatchEventType;
  minute: number;
  teamId?: string;
  isHomeTeam?: boolean;
  playerName: string;
  secondaryText?: string;
}

export interface MatchStats {
  label: string;
  home: number;
  away: number;
  unit?: string;
}

export interface MatchLineupPlayer {
  id: string;
  teamId: string;
  teamName: string;
  playerName: string;
  position?: string;
  squadNumber?: number;
  isStarter: boolean;
  isHomeTeam: boolean;
  imageUrl?: string;
}

export interface MatchLineups {
  home: MatchLineupPlayer[];
  away: MatchLineupPlayer[];
}

export interface Match {
  id: string;
  competition: Competition;
  homeTeam: Team;
  awayTeam: Team;
  startTime: string;
  status: MatchStatus;
  homeScore: number;
  awayScore: number;
  minute?: number;
  venue?: string;
  round?: string;
  isLive: boolean;
  events: MatchEvent[];
  stats: MatchStats[];
}

export interface StandingRow {
  position: number;
  team: Team;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: FormResult[];
}

export interface StandingsTable {
  id: string;
  title: string;
  competition: Competition;
  rows: StandingRow[];
}

export interface SearchResult {
  id: string;
  type: "match" | "team" | "competition";
  title: string;
  subtitle: string;
  href: string;
  badgeLabel: string;
}

export interface HomePageData {
  featuredMatches: Match[];
  liveMatches: Match[];
  todayMatches: Match[];
  tomorrowMatches: Match[];
  popularCompetitions: Competition[];
  standingsPreview: StandingsTable | null;
  dataSource: DataSource;
  fallbackReason?: string;
}

export interface ServiceResult<T> {
  data: T;
  dataSource: DataSource;
  fallbackReason?: string;
}
