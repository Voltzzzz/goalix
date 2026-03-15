"use client";

import { useQuery } from "@tanstack/react-query";

import { footballQueries } from "@/features/football/api/queries";

export function useFootballSearch(query: string) {
  return useQuery(footballQueries.search(query));
}
