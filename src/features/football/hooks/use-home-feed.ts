"use client";

import { useQuery } from "@tanstack/react-query";

import { footballQueries } from "@/features/football/api/queries";

export function useHomeFeed(date: string) {
  return useQuery(footballQueries.home(date));
}

export function usePopularCompetitions() {
  return useQuery(footballQueries.popularCompetitions());
}
