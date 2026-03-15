import { create } from "zustand";

import type { HomeFeedTab } from "@/features/football/types/domain";

interface UiStore {
  activeHomeTab: HomeFeedTab;
  setActiveHomeTab: (tab: HomeFeedTab) => void;
  selectedCompetitionCodes: string[];
  toggleCompetitionCode: (competitionCode: string) => void;
  clearCompetitionCodes: () => void;
  favoriteCompetitionCodes: string[];
  favoriteTeamIds: string[];
  isSearchSheetOpen: boolean;
  setSearchSheetOpen: (value: boolean) => void;
}

export const useUiStore = create<UiStore>((set) => ({
  activeHomeTab: "live",
  setActiveHomeTab: (activeHomeTab) => set({ activeHomeTab }),
  selectedCompetitionCodes: [],
  toggleCompetitionCode: (competitionCode) =>
    set((state) => ({
      selectedCompetitionCodes: state.selectedCompetitionCodes.includes(
        competitionCode,
      )
        ? state.selectedCompetitionCodes.filter((code) => code !== competitionCode)
        : [...state.selectedCompetitionCodes, competitionCode],
    })),
  clearCompetitionCodes: () => set({ selectedCompetitionCodes: [] }),
  favoriteCompetitionCodes: ["PL", "PD", "CL"],
  favoriteTeamIds: ["57", "81", "108"],
  isSearchSheetOpen: false,
  setSearchSheetOpen: (isSearchSheetOpen) => set({ isSearchSheetOpen }),
}));
