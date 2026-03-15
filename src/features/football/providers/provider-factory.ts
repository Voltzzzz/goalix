import type { FootballProvider } from "@/features/football/providers/football-provider";
import { isRemoteFootballProviderEnabled } from "@/lib/config/env";
import { MockFootballProvider } from "@/features/football/providers/mock-provider";
import { TheSportsDbProvider } from "@/features/football/providers/thesportsdb.provider";

export function createFootballProvider(): FootballProvider {
  if (isRemoteFootballProviderEnabled) {
    return new TheSportsDbProvider();
  }

  return new MockFootballProvider();
}
