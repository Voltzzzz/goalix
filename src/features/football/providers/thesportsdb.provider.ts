import { buildUrl, getJson } from "@/lib/api/http-client";
import { env } from "@/lib/config/env";
import { mapApiCompetitionToDomain } from "@/features/football/mappers/competition.mapper";
import {
  mapApiEventStatsToDomain,
  mapApiLineupsToDomain,
  mapApiMatchToDomain,
  mapApiTimelineToDomain,
} from "@/features/football/mappers/match.mapper";
import { mapApiStandingsToDomain } from "@/features/football/mappers/standings.mapper";
import { mapApiTeamToDomain } from "@/features/football/mappers/team.mapper";
import type { FootballProvider } from "@/features/football/providers/football-provider";
import type {
  TheSportsDbAllLeaguesResponse,
  TheSportsDbCountryLeaguesResponse,
  TheSportsDbEventStatsResponse,
  TheSportsDbEventsResponse,
  TheSportsDbLeagueResponse,
  TheSportsDbLineupResponse,
  TheSportsDbLookupEventResponse,
  TheSportsDbResultsResponse,
  TheSportsDbStandingsResponse,
  TheSportsDbTeamsResponse,
  TheSportsDbTimelineResponse,
} from "@/features/football/types/api";
import type {
  Competition,
  HomePageData,
  Match,
  MatchFeedBucket,
  MatchScope,
  SearchResult,
  Team,
  TeamForm,
} from "@/features/football/types/domain";
import { toFootballApiDate } from "@/features/football/utils/dates";
import { sortMatches } from "@/features/football/utils/match-status";
import { extractSlugIdentifier } from "@/features/football/utils/slug";

const SOCCER_SPORT = "Soccer";
const POPULAR_SEARCH_COUNTRIES = ["England", "Spain", "Italy", "Germany", "France", "Portugal"];

function shiftDate(dateKey: string, amount: number) {
  const date = new Date(`${dateKey}T00:00:00`);
  date.setDate(date.getDate() + amount);
  return toFootballApiDate(date);
}

function normalizeDateKey(date?: string) {
  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return date;
  }

  const parsed = date ? new Date(date) : new Date();
  return toFootballApiDate(parsed);
}

function buildSeasonForApi(seasonLabel?: string) {
  if (!seasonLabel) {
    return undefined;
  }

  if (/^\d{4}-\d{4}$/.test(seasonLabel)) {
    return seasonLabel;
  }

  const slashMatch = seasonLabel.match(/^(\d{4})\/(\d{2})$/);
  if (slashMatch) {
    const [, start, endSuffix] = slashMatch;
    return `${start}-${start.slice(0, 2)}${endSuffix}`;
  }

  return seasonLabel;
}

function uniqueMatches(matches: Match[]) {
  return matches.filter(
    (match, index, collection) =>
      collection.findIndex((candidate) => candidate.id === match.id) === index,
  );
}

function sortRecentMatches(matches: Match[]) {
  return [...matches].sort(
    (left, right) =>
      new Date(right.startTime).getTime() - new Date(left.startTime).getTime(),
  );
}

function sortUpcomingMatches(matches: Match[]) {
  return [...matches].sort(
    (left, right) =>
      new Date(left.startTime).getTime() - new Date(right.startTime).getTime(),
  );
}

function formFromMatches(matches: Match[], teamId: string): TeamForm | undefined {
  const results = matches.slice(0, 5).map((match) => {
    const isHome = match.homeTeam.id === teamId;
    const teamScore = isHome ? match.homeScore : match.awayScore;
    const opponentScore = isHome ? match.awayScore : match.homeScore;

    if (teamScore > opponentScore) {
      return "W";
    }

    if (teamScore < opponentScore) {
      return "L";
    }

    return "D";
  });

  if (!results.length) {
    return undefined;
  }

  const wins = results.filter((result) => result === "W").length;
  return {
    results,
    streakLabel: wins >= 3 ? `${wins} vitórias em 5` : "Forma recente",
  };
}

function buildSearchResultCompetition(competition: Competition): SearchResult {
  return {
    id: competition.id,
    type: "competition",
    title: competition.name,
    subtitle: `${competition.country} • ${competition.seasonLabel}`,
    href: `/competitions/${competition.slug}`,
    badgeLabel: "Competição",
  };
}

function buildSearchResultTeam(team: Team): SearchResult {
  return {
    id: team.id,
    type: "team",
    title: team.name,
    subtitle: `${team.country} • ${team.stadium ?? team.leagueName ?? "Equipa"}`,
    href: `/teams/${team.slug}`,
    badgeLabel: "Equipa",
  };
}

function buildSearchResultMatch(match: Match): SearchResult {
  return {
    id: match.id,
    type: "match",
    title: `${match.homeTeam.shortName} vs ${match.awayTeam.shortName}`,
    subtitle: `${match.competition.name} • ${match.venue ?? "Estádio por confirmar"}`,
    href: `/matches/${match.id}`,
    badgeLabel: "Jogo",
  };
}

export class TheSportsDbProvider implements FootballProvider {
  readonly source = "thesportsdb" as const;

  private async request<T>(
    endpoint: string,
    params?: Record<string, string | number | boolean | null | undefined>,
    revalidate = 120,
  ) {
    const url = buildUrl(
      `${env.theSportsDbBaseUrl}/${env.theSportsDbApiKey}/${endpoint}`,
      params,
    );

    return getJson<T>(url, {
      next: { revalidate },
    });
  }

  private async getLeagueDetails(leagueId: string) {
    const response = await this.request<TheSportsDbLeagueResponse>(
      "lookupleague.php",
      { id: leagueId },
      60 * 60,
    );

    return response.leagues?.[0] ?? null;
  }

  private async getEventsByDay(date: string) {
    const response = await this.request<TheSportsDbEventsResponse>(
      "eventsday.php",
      { d: date, s: SOCCER_SPORT },
      120,
    );

    return response.events ?? [];
  }

  private async getCompetitionNextLeagueMatches(leagueId: string) {
    const response = await this.request<TheSportsDbEventsResponse>(
      "eventsnextleague.php",
      { id: leagueId },
      120,
    );

    return response.events ?? [];
  }

  private async getCompetitionPastLeagueMatches(leagueId: string) {
    const response = await this.request<TheSportsDbEventsResponse>(
      "eventspastleague.php",
      { id: leagueId },
      120,
    );

    return response.events ?? [];
  }

  private async getLeagueTeams(leagueName: string) {
    const response = await this.request<TheSportsDbTeamsResponse>(
      "search_all_teams.php",
      { l: leagueName },
      60 * 30,
    );

    return response.teams ?? [];
  }

  private async getCountryLeagues(country: string) {
    const response = await this.request<TheSportsDbCountryLeaguesResponse>(
      "search_all_leagues.php",
      { s: SOCCER_SPORT, c: country },
      60 * 30,
    );

    return response.countries ?? [];
  }

  async getHomeFeed(date: string): Promise<HomePageData> {
    const dateKey = normalizeDateKey(date);
    const tomorrowKey = shiftDate(dateKey, 1);

    const [todayMatches, tomorrowMatches, popularCompetitions, featuredMatches] =
      await Promise.all([
        this.getMatches({ bucket: "today", date: dateKey }),
        this.getMatches({ bucket: "tomorrow", date: dateKey }),
        this.getPopularCompetitions(),
        this.getFeaturedMatches(dateKey),
      ]);

    const liveMatches = todayMatches.filter((match) => match.isLive);
    const standingsPreview = popularCompetitions.length
      ? (await this.getCompetitionStandings(popularCompetitions[0].id)).at(0) ?? null
      : null;

    return {
      featuredMatches,
      liveMatches,
      todayMatches,
      tomorrowMatches:
        tomorrowMatches.length > 0
          ? tomorrowMatches
          : await this.getMatches({ date: tomorrowKey }),
      popularCompetitions,
      standingsPreview,
      dataSource: "thesportsdb",
    } satisfies HomePageData;
  }

  async getFeaturedMatches(date?: string): Promise<Match[]> {
    const dateKey = normalizeDateKey(date);
    const [todayMatches, popularCompetitions] = await Promise.all([
      this.getMatches({ date: dateKey }),
      this.getPopularCompetitions(),
    ]);

    const liveMatches = todayMatches.filter((match) => match.isLive);
    if (liveMatches.length >= 2) {
      return liveMatches.slice(0, 3);
    }

    const supplements = await Promise.all(
      popularCompetitions.slice(0, 3).map((competition) =>
        this.getCompetitionNextLeagueMatches(competition.id),
      ),
    );

    return uniqueMatches([
      ...todayMatches,
      ...supplements.flat().map((event) =>
        mapApiMatchToDomain(event, { forceStatus: "NS" }),
      ),
    ])
      .slice(0, 4)
      .sort((left, right) => Number(right.isLive) - Number(left.isLive));
  }

  async getPopularCompetitions(): Promise<Competition[]> {
    const competitions = await Promise.all(
      env.theSportsDbPopularLeagueIds.map(async (leagueId) => {
        const details = await this.getLeagueDetails(leagueId);
        return details ? mapApiCompetitionToDomain(details) : null;
      }),
    );

    const filteredCompetitions = competitions.filter(Boolean) as Competition[];

    return filteredCompetitions;
  }

  async getMatches(options?: {
    bucket?: MatchFeedBucket;
    date?: string;
    competition?: string;
    team?: string;
    limit?: number;
  }) {
    const baseDate = normalizeDateKey(options?.date);
    const targetDate =
      options?.bucket === "tomorrow" ? shiftDate(baseDate, 1) : baseDate;
    const events = await this.getEventsByDay(targetDate);

    let matches = events.map((event) => mapApiMatchToDomain(event));

    if (options?.bucket === "live") {
      matches = matches.filter((match) => match.isLive);
    }

    if (options?.competition) {
      const normalized = options.competition.toLowerCase();
      matches = matches.filter(
        (match) =>
          match.competition.id === options.competition ||
          match.competition.code.toLowerCase() === normalized ||
          match.competition.slug === normalized,
      );
    }

    if (options?.team) {
      const normalized = options.team.toLowerCase();
      matches = matches.filter(
        (match) =>
          match.homeTeam.id === options.team ||
          match.awayTeam.id === options.team ||
          match.homeTeam.slug === normalized ||
          match.awayTeam.slug === normalized,
      );
    }

    const sorted = sortMatches(matches);
    return options?.limit ? sorted.slice(0, options.limit) : sorted;
  }

  async getMatch(matchId: string) {
    const [eventResponse, timeline, stats] = await Promise.all([
      this.request<TheSportsDbLookupEventResponse>("lookupevent.php", { id: matchId }, 120),
      this.getMatchTimeline(matchId),
      this.getMatchStats(matchId),
    ]);

    const event = eventResponse.events?.[0] ?? eventResponse.event?.[0] ?? null;
    if (!event) {
      return null;
    }

    return mapApiMatchToDomain(event, {
      events: timeline,
      stats,
    });
  }

  async getMatchTimeline(matchId: string) {
    const response = await this.request<TheSportsDbTimelineResponse>(
      "lookuptimeline.php",
      { id: matchId },
      60,
    );

    return mapApiTimelineToDomain(response.timeline ?? []);
  }

  async getMatchLineups(matchId: string) {
    const response = await this.request<TheSportsDbLineupResponse>(
      "lookuplineup.php",
      { id: matchId },
      60,
    );

    const lineup = response.lineup ?? [];
    return lineup.length ? mapApiLineupsToDomain(lineup) : null;
  }

  async getMatchStats(matchId: string) {
    const response = await this.request<TheSportsDbEventStatsResponse>(
      "lookupeventstats.php",
      { id: matchId },
      60,
    );

    return mapApiEventStatsToDomain(response.eventstats ?? []);
  }

  async getCompetition(identifier: string): Promise<Competition | null> {
    const leagueId = extractSlugIdentifier(identifier);
    const response = await this.request<TheSportsDbLeagueResponse>(
      "lookupleague.php",
      { id: leagueId },
      60 * 60,
    );

    const league = response.leagues?.[0] ?? null;
    if (!league) {
      return null;
    }

    return mapApiCompetitionToDomain(league);
  }

  async getCompetitionFixtures(identifier: string) {
    const leagueId = extractSlugIdentifier(identifier);
    const [upcoming, recent] = await Promise.all([
      this.getCompetitionNextLeagueMatches(leagueId),
      this.getCompetitionPastLeagueMatches(leagueId),
    ]);

    return uniqueMatches([
      ...sortUpcomingMatches(
        upcoming.map((event) => mapApiMatchToDomain(event, { forceStatus: "NS" })),
      ),
      ...sortRecentMatches(
        recent.map((event) => mapApiMatchToDomain(event, { forceStatus: "FT" })),
      ),
    ]);
  }

  async getCompetitionMatches(identifier: string, scope: MatchScope = "all") {
    const leagueId = extractSlugIdentifier(identifier);

    if (scope === "upcoming") {
      const matches = await this.getCompetitionNextLeagueMatches(leagueId);
      return sortUpcomingMatches(
        matches.map((event) => mapApiMatchToDomain(event, { forceStatus: "NS" })),
      );
    }

    if (scope === "recent") {
      const matches = await this.getCompetitionPastLeagueMatches(leagueId);
      return sortRecentMatches(
        matches.map((event) => mapApiMatchToDomain(event, { forceStatus: "FT" })),
      );
    }

    return this.getCompetitionFixtures(identifier);
  }

  async getCompetitionStandings(identifier: string, season?: string) {
    const leagueId = extractSlugIdentifier(identifier);
    const [league, table] = await Promise.all([
      this.getLeagueDetails(leagueId),
      this.request<TheSportsDbStandingsResponse>(
        "lookuptable.php",
        {
          l: leagueId,
          s: buildSeasonForApi(season),
        },
        60 * 10,
      ),
    ]);

    return mapApiStandingsToDomain(table, league);
  }

  async getTeam(identifier: string) {
    const teamId = extractSlugIdentifier(identifier);
    const response = await this.request<TheSportsDbTeamsResponse>(
      "lookupteam.php",
      { id: teamId },
      60 * 60,
    );

    const team = response.teams?.[0] ?? null;
    if (!team) {
      return null;
    }

    const [lastMatches, standings] = await Promise.all([
      this.getTeamLastMatches(teamId),
      team.idLeague ? this.getCompetitionStandings(team.idLeague) : Promise.resolve([]),
    ]);

    const standingRow = standings.at(0)?.rows.find((row) => row.team.id === teamId);

    return mapApiTeamToDomain(team, {
      form: formFromMatches(lastMatches, teamId),
      standingSummary: standingRow
        ? {
            competitionCode: standingRow.team.standingSummary?.competitionCode ?? team.idLeague ?? "",
            position: standingRow.position,
            points: standingRow.points,
          }
        : undefined,
    });
  }

  async searchTeams(query: string) {
    const response = await this.request<TheSportsDbTeamsResponse>(
      "searchteams.php",
      { t: query },
      60 * 10,
    );

    return (response.teams ?? []).map((team) => mapApiTeamToDomain(team));
  }

  async getTeamNextMatches(identifier: string) {
    const teamId = extractSlugIdentifier(identifier);
    const response = await this.request<TheSportsDbEventsResponse>(
      "eventsnext.php",
      { id: teamId },
      120,
    );

    return sortUpcomingMatches(
      (response.events ?? []).map((event) =>
        mapApiMatchToDomain(event, { forceStatus: "NS" }),
      ),
    );
  }

  async getTeamLastMatches(identifier: string) {
    const teamId = extractSlugIdentifier(identifier);
    const response = await this.request<TheSportsDbResultsResponse>(
      "eventslast.php",
      { id: teamId },
      120,
    );

    return sortRecentMatches(
      (response.results ?? []).map((event) =>
        mapApiMatchToDomain(event, { forceStatus: "FT" }),
      ),
    );
  }

  async getTeamMatches(identifier: string, scope: MatchScope = "all") {
    if (scope === "upcoming") {
      return this.getTeamNextMatches(identifier);
    }

    if (scope === "recent") {
      return this.getTeamLastMatches(identifier);
    }

    const [upcoming, recent] = await Promise.all([
      this.getTeamNextMatches(identifier),
      this.getTeamLastMatches(identifier),
    ]);

    return uniqueMatches([...upcoming, ...recent]);
  }

  async search(query: string) {
    const normalized = query.trim();
    if (normalized.length < 2) {
      return [];
    }

    const [eventsResponse, teams, allLeagues, countryLeagueGroups] = await Promise.all([
      this.request<TheSportsDbLookupEventResponse>(
        "searchevents.php",
        { e: normalized },
        60 * 10,
      ),
      this.searchTeams(normalized),
      this.request<TheSportsDbAllLeaguesResponse>("all_leagues.php", undefined, 60 * 60),
      Promise.all(
        POPULAR_SEARCH_COUNTRIES.filter((country) =>
          country.toLowerCase().includes(normalized.toLowerCase()),
        ).map((country) => this.getCountryLeagues(country)),
      ),
    ]);

    const competitionMatches = [
      ...(allLeagues.leagues ?? [])
        .filter(
          (league) =>
            league.strSport === SOCCER_SPORT &&
            league.strLeague.toLowerCase().includes(normalized.toLowerCase()),
        )
        .map((league) => mapApiCompetitionToDomain(league)),
      ...countryLeagueGroups
        .flat()
        .filter((league) => league.strSport === SOCCER_SPORT)
        .map((league) => mapApiCompetitionToDomain(league)),
    ];

    const matchResults = (eventsResponse.event ?? eventsResponse.events ?? [])
      .slice(0, 6)
      .map((event) => buildSearchResultMatch(mapApiMatchToDomain(event)));

    const teamResults = teams.slice(0, 6).map(buildSearchResultTeam);
    const competitionResults = competitionMatches
      .slice(0, 6)
      .map(buildSearchResultCompetition);

    return [
      ...matchResults,
      ...teamResults,
      ...competitionResults,
    ].filter(
      (result, index, collection) =>
        collection.findIndex(
          (candidate) => candidate.type === result.type && candidate.id === result.id,
        ) === index,
    );
  }

  async getCompetitionTeams(identifier: string) {
    const competition = await this.getCompetition(identifier);
    if (!competition) {
      return [];
    }

    const teams = await this.getLeagueTeams(competition.name);
    return teams.map((team) => mapApiTeamToDomain(team));
  }
}
