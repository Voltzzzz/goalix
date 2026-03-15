"use client";

import { useQuery } from "@tanstack/react-query";

import { footballQueries } from "@/features/football/api/queries";

export function useTeam(identifier: string) {
  return useQuery(footballQueries.team(identifier));
}

export function useTeamNextMatches(identifier: string) {
  return useQuery(footballQueries.teamNextMatches(identifier));
}

export function useTeamLastMatches(identifier: string) {
  return useQuery(footballQueries.teamLastMatches(identifier));
}

export function useTeamMatches(
  identifier: string,
  scope: "recent" | "upcoming" | "all" = "all",
) {
  return useQuery(footballQueries.teamMatches(identifier, scope));
}
