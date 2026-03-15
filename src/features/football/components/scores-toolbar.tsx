"use client";

import { Star } from "lucide-react";

import type { Competition, HomeFeedTab } from "@/features/football/types/domain";
import { DateSelector } from "@/features/football/components/date-selector";
import { LivePill } from "@/features/football/components/live-pill";
import { cn } from "@/lib/utils";

const tabs: Array<{ id: HomeFeedTab; label: string }> = [
  { id: "live", label: "Ao vivo" },
  { id: "today", label: "Hoje" },
  { id: "tomorrow", label: "Amanhã" },
  { id: "favorites", label: "Favoritos" },
];

export function ScoresToolbar({
  activeTab,
  onTabChange,
  competitions,
  selectedCompetitionCodes,
  onToggleCompetition,
  onClearCompetitions,
  matchesCount,
  liveCount,
  todayCount,
  renderDate,
}: {
  activeTab: HomeFeedTab;
  onTabChange: (tab: HomeFeedTab) => void;
  competitions: Competition[];
  selectedCompetitionCodes: string[];
  onToggleCompetition: (competitionCode: string) => void;
  onClearCompetitions: () => void;
  matchesCount: number;
  liveCount: number;
  todayCount: number;
  renderDate: string;
}) {
  return (
    <div className="border-y border-white/6 py-4 sm:py-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5 text-sm text-white/50">
            <LivePill className="text-[11px]" />
            <span>{liveCount} ao vivo</span>
            <span className="text-white/20">•</span>
            <span>{todayCount} hoje</span>
            <span className="hidden text-white/20 sm:inline">•</span>
            <span className="hidden sm:inline">{matchesCount} visíveis</span>
          </div>

          <div className="mt-4 flex items-center gap-5 overflow-x-auto pb-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  "inline-flex items-center border-b-2 pb-2 text-sm font-semibold transition-all whitespace-nowrap",
                  activeTab === tab.id
                    ? "border-[var(--brand-green)] text-white"
                    : "border-transparent text-[#8EA0B5] hover:text-white",
                )}
              >
                {tab.id === "favorites" ? (
                  <Star className="mr-2 size-4" />
                ) : null}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 xl:min-w-[420px] xl:max-w-[520px] xl:items-end">
          <div className="w-full xl:max-w-[300px]">
            <DateSelector
              referenceDate={renderDate}
              activeTab={activeTab}
              onChange={(tab) => onTabChange(tab)}
            />
          </div>

          <div className="flex w-full items-center gap-2 overflow-x-auto pb-1 xl:justify-end">
            <button
              type="button"
              onClick={onClearCompetitions}
              className={cn(
                "border-b pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-all",
                selectedCompetitionCodes.length === 0
                  ? "border-[var(--brand-green)] text-white"
                  : "border-transparent text-[#8EA0B5] hover:text-white",
              )}
            >
              Todas
            </button>
            {competitions.map((competition) => {
              const selected = selectedCompetitionCodes.includes(competition.code);

              return (
                <button
                  key={competition.id}
                  type="button"
                  onClick={() => onToggleCompetition(competition.code)}
                  className={cn(
                    "border-b pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-all",
                    selected
                      ? "border-[var(--brand-green)] text-white"
                      : "border-transparent text-[#8EA0B5] hover:text-white",
                  )}
                >
                  {competition.code}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
