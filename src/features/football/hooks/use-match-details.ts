"use client";

import { useQuery } from "@tanstack/react-query";

import { footballQueries } from "@/features/football/api/queries";

export function useMatchDetails(matchId: string) {
  return useQuery(footballQueries.match(matchId));
}

export function useMatchTimeline(matchId: string) {
  return useQuery(footballQueries.matchTimeline(matchId));
}

export function useMatchLineups(matchId: string) {
  return useQuery(footballQueries.matchLineups(matchId));
}

export function useMatchStats(matchId: string) {
  return useQuery(footballQueries.matchStats(matchId));
}
