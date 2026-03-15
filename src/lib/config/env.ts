export type FootballProviderName = "mock" | "thesportsdb";

const provider =
  process.env.NEXT_PUBLIC_FOOTBALL_PROVIDER ??
  process.env.FOOTBALL_PROVIDER ??
  "thesportsdb";

export const env = {
  footballProvider: provider as FootballProviderName,
  theSportsDbBaseUrl:
    process.env.NEXT_PUBLIC_THESPORTSDB_BASE_URL ??
    process.env.THESPORTSDB_BASE_URL ??
    "https://www.thesportsdb.com/api/v1/json",
  theSportsDbApiKey:
    process.env.NEXT_PUBLIC_THESPORTSDB_API_KEY ??
    process.env.THESPORTSDB_API_KEY ??
    "123",
  theSportsDbPopularLeagueIds: (
    process.env.NEXT_PUBLIC_THESPORTSDB_POPULAR_LEAGUE_IDS ??
    process.env.THESPORTSDB_POPULAR_LEAGUE_IDS ??
    "4328,4335,4332,4331,4334,4480"
  )
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean),
};

export const isRemoteFootballProviderEnabled =
  env.footballProvider === "thesportsdb";
