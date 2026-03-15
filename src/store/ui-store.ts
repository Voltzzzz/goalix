import { create } from "zustand";

import type { HomeFeedTab } from "@/features/football/types/domain";

interface UiStore {
  activeHomeTab: HomeFeedTab;
  setActiveHomeTab: (tab: HomeFeedTab) => void;
  selectedCompetitionIds: string[];
  toggleCompetitionId: (competitionId: string) => void;
  clearCompetitionIds: () => void;
  favoriteCompetitionIds: string[];
  favoriteTeamIds: string[];
  isSearchSheetOpen: boolean;
  setSearchSheetOpen: (value: boolean) => void;
}

export const useUiStore = create<UiStore>((set) => ({
  activeHomeTab: "live",
  setActiveHomeTab: (activeHomeTab) => set({ activeHomeTab }),
  selectedCompetitionIds: [],
  toggleCompetitionId: (competitionId) =>
    set((state) => ({
      selectedCompetitionIds: state.selectedCompetitionIds.includes(
        competitionId,
      )
        ? state.selectedCompetitionIds.filter((id) => id !== competitionId)
        : [...state.selectedCompetitionIds, competitionId],
    })),
  clearCompetitionIds: () => set({ selectedCompetitionIds: [] }),
  favoriteCompetitionIds: ["4344", "4328", "4480"],
  favoriteTeamIds: ["57", "81", "108"],
  isSearchSheetOpen: false,
  setSearchSheetOpen: (isSearchSheetOpen) => set({ isSearchSheetOpen }),
}));
