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
};

export const isRemoteFootballProviderEnabled =
  env.footballProvider === "thesportsdb";
