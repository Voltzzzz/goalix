export interface TheSportsDbLeagueSummary {
  idLeague: string;
  strLeague: string;
  strSport: string;
}

export interface TheSportsDbLeagueDetails {
  idLeague: string;
  strSport: string;
  strLeague: string;
  strLeagueAlternate?: string | null;
  strCurrentSeason?: string | null;
  strCountry?: string | null;
  strBadge?: string | null;
  strLogo?: string | null;
  strBanner?: string | null;
  strDescriptionEN?: string | null;
  intDivision?: string | null;
  idCup?: string | null;
}

export interface TheSportsDbLeagueResponse {
  leagues: TheSportsDbLeagueDetails[] | null;
}

export interface TheSportsDbAllLeaguesResponse {
  leagues: TheSportsDbLeagueSummary[] | null;
}

export interface TheSportsDbCountryLeaguesResponse {
  countries: TheSportsDbLeagueDetails[] | null;
}

export interface TheSportsDbTeam {
  idTeam: string;
  strTeam: string;
  strTeamShort?: string | null;
  strCountry?: string | null;
  strSport?: string | null;
  strLeague?: string | null;
  idLeague?: string | null;
  strDescriptionEN?: string | null;
  strDescriptionPT?: string | null;
  strStadium?: string | null;
  strBadge?: string | null;
  strBanner?: string | null;
  strLogo?: string | null;
  intFormedYear?: string | null;
}

export interface TheSportsDbTeamsResponse {
  teams: TheSportsDbTeam[] | null;
}

export interface TheSportsDbEvent {
  idEvent: string;
  strTimestamp?: string | null;
  dateEvent?: string | null;
  strTime?: string | null;
  strTimeLocal?: string | null;
  strEvent: string;
  strLeague: string;
  idLeague: string;
  strLeagueBadge?: string | null;
  strSeason?: string | null;
  strHomeTeam: string;
  idHomeTeam?: string | null;
  strHomeTeamBadge?: string | null;
  strAwayTeam: string;
  idAwayTeam?: string | null;
  strAwayTeamBadge?: string | null;
  intHomeScore?: string | number | null;
  intAwayScore?: string | number | null;
  intRound?: string | number | null;
  strVenue?: string | null;
  strCountry?: string | null;
  strStatus?: string | null;
  strThumb?: string | null;
  strBanner?: string | null;
  strPostponed?: string | null;
}

export interface TheSportsDbEventsResponse {
  events: TheSportsDbEvent[] | null;
}

export interface TheSportsDbResultsResponse {
  results: TheSportsDbEvent[] | null;
}

export interface TheSportsDbLookupEventResponse {
  events?: TheSportsDbEvent[] | null;
  event?: TheSportsDbEvent[] | null;
}

export interface TheSportsDbStandingRow {
  idStanding: string;
  intRank: string;
  idTeam: string;
  strTeam: string;
  strBadge?: string | null;
  idLeague: string;
  strLeague: string;
  strSeason: string;
  strForm?: string | null;
  intPlayed: string;
  intWin: string;
  intLoss: string;
  intDraw: string;
  intGoalsFor: string;
  intGoalsAgainst: string;
  intGoalDifference: string;
  intPoints: string;
}

export interface TheSportsDbStandingsResponse {
  table: TheSportsDbStandingRow[] | null;
}

export interface TheSportsDbTimelineEvent {
  idTimeline: string;
  idEvent: string;
  strTimeline: string;
  strTimelineDetail?: string | null;
  strHome?: string | null;
  idPlayer?: string | null;
  strPlayer?: string | null;
  idAssist?: string | null;
  strAssist?: string | null;
  intTime?: string | null;
  idTeam?: string | null;
  strComment?: string | null;
}

export interface TheSportsDbTimelineResponse {
  timeline: TheSportsDbTimelineEvent[] | null;
}

export interface TheSportsDbLineupPlayer {
  idLineup: string;
  idEvent: string;
  strPosition?: string | null;
  strHome?: string | null;
  strSubstitute?: string | null;
  intSquadNumber?: string | null;
  idPlayer?: string | null;
  strPlayer?: string | null;
  idTeam?: string | null;
  strTeam?: string | null;
  strThumb?: string | null;
  strRender?: string | null;
  strCutout?: string | null;
}

export interface TheSportsDbLineupResponse {
  lineup: TheSportsDbLineupPlayer[] | null;
}

export interface TheSportsDbEventStat {
  idStatistic: string;
  idEvent: string;
  strStat: string;
  intHome?: string | null;
  intAway?: string | null;
}

export interface TheSportsDbEventStatsResponse {
  eventstats: TheSportsDbEventStat[] | null;
}
