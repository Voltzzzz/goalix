"use client";

import { useQuery } from "@tanstack/react-query";

import { footballQueries } from "@/features/football/api/queries";

export function useCompetition(identifier: string) {
  return useQuery(footballQueries.competition(identifier));
}

export function useCompetitionFixtures(identifier: string) {
  return useQuery(footballQueries.competitionFixtures(identifier));
}

export function useCompetitionMatches(
  identifier: string,
  scope: "recent" | "upcoming" | "all" = "all",
) {
  return useQuery(footballQueries.competitionMatches(identifier, scope));
}

export function useCompetitionStandings(identifier: string, season?: string) {
  return useQuery(footballQueries.competitionStandings(identifier, season));
}
