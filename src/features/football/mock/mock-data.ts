import type {
  Competition,
  HomePageData,
  Match,
  MatchEvent,
  MatchStats,
  MatchStatus,
  SearchResult,
  StandingRow,
  StandingsTable,
  Team,
  TeamForm,
} from "@/features/football/types/domain";
import {
  getGoalixCompetitionPreset,
  goalixCompetitionPresets,
  mapGoalixCompetitionPresetToDomain,
  sortByGoalixCompetitionOrder,
} from "@/features/football/config/thesportsdb-competitions";
import {
  buildTeamSlug,
} from "@/features/football/utils/slug";

function startOfToday() {
  const value = new Date();
  value.setHours(0, 0, 0, 0);
  return value;
}

function atTime(offsetDays: number, hour: number, minute: number) {
  const value = startOfToday();
  value.setDate(value.getDate() + offsetDays);
  value.setHours(hour, minute, 0, 0);
  return value.toISOString();
}

function liveKickoff(minute: number) {
  return new Date(Date.now() - minute * 60_000).toISOString();
}

function buildForm(results: TeamForm["results"], streakLabel: string): TeamForm {
  return { results, streakLabel };
}

function buildCompetition(
  presetId: string,
  currentRound: string,
  seasonLabel = "2025/26",
) {
  const preset = getGoalixCompetitionPreset(presetId);

  if (!preset) {
    throw new Error(`Competition preset not found for ${presetId}`);
  }

  return {
    ...mapGoalixCompetitionPresetToDomain(preset),
    seasonLabel,
    currentRound,
  } satisfies Competition;
}

function buildTeam(input: {
  id: string;
  name: string;
  shortName: string;
  code: string;
  country: string;
  stadium: string;
  coach: string;
  form: TeamForm;
  standingSummary?: Team["standingSummary"];
}) {
  return {
    id: input.id,
    slug: buildTeamSlug(input.name, input.id),
    name: input.name,
    shortName: input.shortName,
    code: input.code,
    country: input.country,
    stadium: input.stadium,
    coach: input.coach,
    form: input.form,
    standingSummary: input.standingSummary,
  } satisfies Team;
}

const competitions = {
  PL: buildCompetition("4328", "Jornada 28"),
  PD: buildCompetition("4335", "Jornada 29"),
  SA: buildCompetition("4332", "Jornada 29"),
  CL: buildCompetition("4480", "Oitavos de final"),
  BL1: buildCompetition("4331", "Jornada 26"),
  FL1: buildCompetition("4334", "Jornada 27"),
  LP: buildCompetition("4344", "Jornada 26"),
  EL: buildCompetition("4481", "Oitavos de final"),
};

const teams = {
  arsenal: buildTeam({
    id: "57",
    name: "Arsenal",
    shortName: "Arsenal",
    code: "ARS",
    country: "Inglaterra",
    stadium: "Emirates Stadium",
    coach: "Mikel Arteta",
    form: buildForm(["W", "W", "D", "W", "W"], "Invicta há 5"),
    standingSummary: { competitionCode: "4328", position: 1, points: 65 },
  }),
  liverpool: buildTeam({
    id: "64",
    name: "Liverpool",
    shortName: "Liverpool",
    code: "LIV",
    country: "Inglaterra",
    stadium: "Anfield",
    coach: "Arne Slot",
    form: buildForm(["W", "D", "W", "L", "W"], "4 vitórias em 5"),
    standingSummary: { competitionCode: "4328", position: 2, points: 62 },
  }),
  city: buildTeam({
    id: "65",
    name: "Manchester City",
    shortName: "Man City",
    code: "MCI",
    country: "Inglaterra",
    stadium: "Etihad Stadium",
    coach: "Pep Guardiola",
    form: buildForm(["W", "W", "W", "D", "W"], "Ataque em alta"),
    standingSummary: { competitionCode: "4328", position: 3, points: 60 },
  }),
  chelsea: buildTeam({
    id: "61",
    name: "Chelsea",
    shortName: "Chelsea",
    code: "CHE",
    country: "Inglaterra",
    stadium: "Stamford Bridge",
    coach: "Enzo Maresca",
    form: buildForm(["D", "W", "L", "W", "D"], "Oscilante"),
    standingSummary: { competitionCode: "4328", position: 5, points: 51 },
  }),
  barcelona: buildTeam({
    id: "81",
    name: "Barcelona",
    shortName: "Barca",
    code: "BAR",
    country: "Espanha",
    stadium: "Estadi Olimpic",
    coach: "Hansi Flick",
    form: buildForm(["W", "W", "W", "W", "D"], "Melhor forma em Espanha"),
    standingSummary: { competitionCode: "4335", position: 1, points: 67 },
  }),
  sociedad: buildTeam({
    id: "92",
    name: "Real Sociedad",
    shortName: "Sociedad",
    code: "RSO",
    country: "Espanha",
    stadium: "Reale Arena",
    coach: "Imanol Alguacil",
    form: buildForm(["L", "W", "D", "W", "L"], "Procura consistência"),
    standingSummary: { competitionCode: "4335", position: 6, points: 46 },
  }),
  realMadrid: buildTeam({
    id: "86",
    name: "Real Madrid",
    shortName: "Real Madrid",
    code: "RMA",
    country: "Espanha",
    stadium: "Santiago Bernabeu",
    coach: "Carlo Ancelotti",
    form: buildForm(["W", "W", "D", "W", "W"], "Pressão no topo"),
    standingSummary: { competitionCode: "4335", position: 2, points: 65 },
  }),
  inter: buildTeam({
    id: "108",
    name: "Inter",
    shortName: "Inter",
    code: "INT",
    country: "Itália",
    stadium: "San Siro",
    coach: "Simone Inzaghi",
    form: buildForm(["W", "D", "W", "W", "W"], "Defesa sólida"),
    standingSummary: { competitionCode: "4332", position: 1, points: 63 },
  }),
  milan: buildTeam({
    id: "98",
    name: "Milan",
    shortName: "Milan",
    code: "MIL",
    country: "Itália",
    stadium: "San Siro",
    coach: "Paulo Fonseca",
    form: buildForm(["W", "L", "W", "D", "W"], "Sempre perigoso"),
    standingSummary: { competitionCode: "4332", position: 3, points: 55 },
  }),
  juventus: buildTeam({
    id: "109",
    name: "Juventus",
    shortName: "Juventus",
    code: "JUV",
    country: "Itália",
    stadium: "Allianz Stadium",
    coach: "Thiago Motta",
    form: buildForm(["D", "W", "D", "W", "L"], "A lutar pelo topo"),
    standingSummary: { competitionCode: "4332", position: 2, points: 58 },
  }),
  bayern: buildTeam({
    id: "5",
    name: "Bayern Munique",
    shortName: "Bayern",
    code: "FCB",
    country: "Alemanha",
    stadium: "Allianz Arena",
    coach: "Vincent Kompany",
    form: buildForm(["W", "W", "W", "D", "W"], "Ritmo muito alto"),
    standingSummary: { competitionCode: "4331", position: 1, points: 61 },
  }),
  leipzig: buildTeam({
    id: "721",
    name: "RB Leipzig",
    shortName: "Leipzig",
    code: "RBL",
    country: "Alemanha",
    stadium: "Red Bull Arena",
    coach: "Marco Rose",
    form: buildForm(["L", "W", "D", "W", "W"], "Bom momento ofensivo"),
    standingSummary: { competitionCode: "4331", position: 4, points: 48 },
  }),
  psg: buildTeam({
    id: "524",
    name: "Paris Saint-Germain",
    shortName: "PSG",
    code: "PSG",
    country: "França",
    stadium: "Parc des Princes",
    coach: "Luis Enrique",
    form: buildForm(["W", "W", "W", "W", "W"], "Domínio total"),
    standingSummary: { competitionCode: "4334", position: 1, points: 66 },
  }),
  monaco: buildTeam({
    id: "548",
    name: "Monaco",
    shortName: "Monaco",
    code: "ASM",
    country: "França",
    stadium: "Stade Louis-II",
    coach: "Adi Hutter",
    form: buildForm(["W", "D", "L", "W", "W"], "Transições rápidas"),
    standingSummary: { competitionCode: "4334", position: 3, points: 52 },
  }),
};

function buildEvents(matchId: string, homeTeam: Team, awayTeam: Team): MatchEvent[] {
  return [
    {
      id: `${matchId}-1`,
      type: "goal",
      minute: 12,
      teamId: homeTeam.id,
      isHomeTeam: true,
      playerName: `${homeTeam.shortName} 9`,
      secondaryText: "Remate cruzado",
    },
    {
      id: `${matchId}-2`,
      type: "card-yellow",
      minute: 25,
      teamId: awayTeam.id,
      isHomeTeam: false,
      playerName: `${awayTeam.shortName} 6`,
      secondaryText: "Falta tática",
    },
    {
      id: `${matchId}-3`,
      type: "goal",
      minute: 53,
      teamId: awayTeam.id,
      isHomeTeam: false,
      playerName: `${awayTeam.shortName} 11`,
      secondaryText: "Finalização na área",
    },
    {
      id: `${matchId}-4`,
      type: "substitution",
      minute: 64,
      teamId: homeTeam.id,
      isHomeTeam: true,
      playerName: `${homeTeam.shortName} 17`,
      secondaryText: "Entrou para mexer com o jogo",
    },
  ];
}

function buildStats(homeBias = 52): MatchStats[] {
  return [
    { label: "Posse", home: homeBias, away: 100 - homeBias, unit: "%" },
    { label: "Remates", home: 14, away: 10 },
    { label: "Remates enquadrados", home: 6, away: 4 },
    { label: "xG", home: 1.82, away: 1.14 },
    { label: "Cantos", home: 7, away: 3 },
  ];
}

function buildMatch(input: {
  id: string;
  competition: Competition;
  homeTeam: Team;
  awayTeam: Team;
  startTime: string;
  status: MatchStatus;
  homeScore: number;
  awayScore: number;
  minute?: number;
  venue: string;
}) {
  return {
    id: input.id,
    competition: input.competition,
    homeTeam: input.homeTeam,
    awayTeam: input.awayTeam,
    startTime: input.startTime,
    status: input.status,
    homeScore: input.homeScore,
    awayScore: input.awayScore,
    minute: input.minute,
    venue: input.venue,
    round: input.competition.currentRound,
    isLive: input.status === "LIVE" || input.status === "HT",
    events: buildEvents(input.id, input.homeTeam, input.awayTeam),
    stats: buildStats(input.homeScore >= input.awayScore ? 56 : 48),
  } satisfies Match;
}

export const mockMatches: Match[] = [
  buildMatch({
    id: "1001",
    competition: competitions.PL,
    homeTeam: teams.arsenal,
    awayTeam: teams.liverpool,
    startTime: liveKickoff(67),
    status: "LIVE",
    homeScore: 2,
    awayScore: 1,
    minute: 67,
    venue: "Emirates Stadium",
  }),
  buildMatch({
    id: "1002",
    competition: competitions.PD,
    homeTeam: teams.barcelona,
    awayTeam: teams.sociedad,
    startTime: liveKickoff(74),
    status: "LIVE",
    homeScore: 3,
    awayScore: 0,
    minute: 74,
    venue: "Estadi Olimpic",
  }),
  buildMatch({
    id: "1003",
    competition: competitions.SA,
    homeTeam: teams.inter,
    awayTeam: teams.milan,
    startTime: liveKickoff(45),
    status: "HT",
    homeScore: 1,
    awayScore: 1,
    minute: 45,
    venue: "San Siro",
  }),
  buildMatch({
    id: "1004",
    competition: competitions.BL1,
    homeTeam: teams.bayern,
    awayTeam: teams.leipzig,
    startTime: atTime(0, 14, 30),
    status: "FT",
    homeScore: 2,
    awayScore: 2,
    venue: "Allianz Arena",
  }),
  buildMatch({
    id: "1005",
    competition: competitions.FL1,
    homeTeam: teams.psg,
    awayTeam: teams.monaco,
    startTime: atTime(0, 20, 0),
    status: "NS",
    homeScore: 0,
    awayScore: 0,
    venue: "Parc des Princes",
  }),
  buildMatch({
    id: "1006",
    competition: competitions.PL,
    homeTeam: teams.city,
    awayTeam: teams.chelsea,
    startTime: atTime(0, 17, 30),
    status: "NS",
    homeScore: 0,
    awayScore: 0,
    venue: "Etihad Stadium",
  }),
  buildMatch({
    id: "1007",
    competition: competitions.PD,
    homeTeam: teams.realMadrid,
    awayTeam: teams.barcelona,
    startTime: atTime(1, 20, 0),
    status: "NS",
    homeScore: 0,
    awayScore: 0,
    venue: "Santiago Bernabeu",
  }),
  buildMatch({
    id: "1008",
    competition: competitions.SA,
    homeTeam: teams.juventus,
    awayTeam: teams.inter,
    startTime: atTime(1, 19, 45),
    status: "NS",
    homeScore: 0,
    awayScore: 0,
    venue: "Allianz Stadium",
  }),
  buildMatch({
    id: "1009",
    competition: competitions.CL,
    homeTeam: teams.arsenal,
    awayTeam: teams.realMadrid,
    startTime: atTime(1, 20, 0),
    status: "NS",
    homeScore: 0,
    awayScore: 0,
    venue: "Emirates Stadium",
  }),
  buildMatch({
    id: "1010",
    competition: competitions.CL,
    homeTeam: teams.barcelona,
    awayTeam: teams.inter,
    startTime: atTime(-1, 20, 0),
    status: "FT",
    homeScore: 2,
    awayScore: 2,
    venue: "Estadi Olimpic",
  }),
];

function buildStandingRow(
  position: number,
  team: Team,
  points: number,
  goalsFor: number,
  goalsAgainst: number,
  form: StandingRow["form"],
) {
  return {
    position,
    team,
    played: 28,
    won: Math.max(points - 20, 10),
    drawn: 5,
    lost: 3,
    goalsFor,
    goalsAgainst,
    goalDifference: goalsFor - goalsAgainst,
    points,
    form,
  } satisfies StandingRow;
}

export const mockStandings: StandingsTable[] = [
  {
    id: "pl-table",
    title: "Premier League",
    competition: competitions.PL,
    rows: [
      buildStandingRow(1, teams.arsenal, 65, 61, 24, ["W", "W", "D", "W", "W"]),
      buildStandingRow(2, teams.liverpool, 62, 58, 27, ["W", "D", "W", "L", "W"]),
      buildStandingRow(3, teams.city, 60, 64, 31, ["W", "W", "W", "D", "W"]),
      buildStandingRow(4, teams.chelsea, 51, 49, 36, ["D", "W", "L", "W", "D"]),
    ],
  },
  {
    id: "pd-table",
    title: "La Liga",
    competition: competitions.PD,
    rows: [
      buildStandingRow(1, teams.barcelona, 67, 62, 20, ["W", "W", "W", "W", "D"]),
      buildStandingRow(2, teams.realMadrid, 65, 59, 24, ["W", "W", "D", "W", "W"]),
      buildStandingRow(3, teams.sociedad, 46, 41, 32, ["L", "W", "D", "W", "L"]),
    ],
  },
  {
    id: "sa-table",
    title: "Serie A",
    competition: competitions.SA,
    rows: [
      buildStandingRow(1, teams.inter, 63, 57, 19, ["W", "D", "W", "W", "W"]),
      buildStandingRow(2, teams.juventus, 58, 44, 21, ["D", "W", "D", "W", "L"]),
      buildStandingRow(3, teams.milan, 55, 52, 29, ["W", "L", "W", "D", "W"]),
    ],
  },
];

const mockCompetitionOverrides = new Map(
  Object.values(competitions).map((competition) => [competition.id, competition]),
);

export const mockCompetitions: Competition[] = sortByGoalixCompetitionOrder(
  goalixCompetitionPresets.map(
    (preset) =>
      mockCompetitionOverrides.get(preset.id) ?? mapGoalixCompetitionPresetToDomain(preset),
  ),
  (competition) => competition.id,
);
export const mockTeams: Team[] = Object.values(teams);

export function getMockMatch(matchId: string) {
  return mockMatches.find((match) => match.id === matchId) ?? null;
}

export function getMockCompetition(identifier: string) {
  const normalized = identifier.toLowerCase();
  return (
    mockCompetitions.find(
      (competition) =>
        competition.id === identifier ||
        competition.code.toLowerCase() === normalized ||
        competition.slug === normalized,
    ) ?? null
  );
}

export function getMockTeam(identifier: string) {
  const normalized = identifier.toLowerCase();
  return (
    mockTeams.find(
      (team) => team.id === identifier || team.slug === normalized,
    ) ?? null
  );
}

export function getMockSearchResults(query: string) {
  const normalized = query.trim().toLowerCase();

  const competitionResults = mockCompetitions
    .filter((competition) =>
      `${competition.name} ${competition.country}`.toLowerCase().includes(normalized),
    )
    .map(
      (competition) =>
        ({
          id: competition.id,
          type: "competition",
          title: competition.name,
          subtitle: `${competition.country} • ${competition.seasonLabel}`,
          href: `/competitions/${competition.slug}`,
          badgeLabel: "Competição",
        }) satisfies SearchResult,
    );

  const teamResults = mockTeams
    .filter((team) =>
      `${team.name} ${team.country}`.toLowerCase().includes(normalized),
    )
    .map(
      (team) =>
        ({
          id: team.id,
          type: "team",
          title: team.name,
          subtitle: `${team.country} • ${team.stadium}`,
          href: `/teams/${team.slug}`,
          badgeLabel: "Equipa",
        }) satisfies SearchResult,
    );

  const matchResults = mockMatches
    .filter((match) =>
      `${match.homeTeam.name} ${match.awayTeam.name} ${match.competition.name}`
        .toLowerCase()
        .includes(normalized),
    )
    .map(
      (match) =>
        ({
          id: match.id,
          type: "match",
          title: `${match.homeTeam.shortName} vs ${match.awayTeam.shortName}`,
          subtitle: `${match.competition.name} • ${new Date(match.startTime).toLocaleDateString("pt-PT")}`,
          href: `/matches/${match.id}`,
          badgeLabel: "Jogo",
        }) satisfies SearchResult,
    );

  return [...matchResults, ...teamResults, ...competitionResults].slice(0, 10);
}

export function getMockHomePageData() {
  const liveMatches = sortByGoalixCompetitionOrder(
    mockMatches.filter((match) => match.isLive),
    (match) => match.competition.id,
  );
  const todayMatches = sortByGoalixCompetitionOrder(
    mockMatches.filter((match) => {
      const matchDate = new Date(match.startTime);
      const today = startOfToday();
      return matchDate >= today && matchDate < new Date(today.getTime() + 86_400_000);
    }),
    (match) => match.competition.id,
  );
  const tomorrowMatches = sortByGoalixCompetitionOrder(
    mockMatches.filter((match) => {
      const tomorrow = startOfToday();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const end = new Date(tomorrow.getTime() + 86_400_000);
      const matchDate = new Date(match.startTime);
      return matchDate >= tomorrow && matchDate < end;
    }),
    (match) => match.competition.id,
  );

  return {
    featuredMatches: [liveMatches[0], liveMatches[1], tomorrowMatches[0] ?? todayMatches[0]].filter(
      Boolean,
    ),
    liveMatches,
    todayMatches,
    tomorrowMatches,
    popularCompetitions: mockCompetitions,
    standingsPreview: mockStandings[0],
    dataSource: "mock",
  } satisfies HomePageData;
}
