"use client";

import { Radio, Star } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import { DateSelector } from "@/features/football/components/date-selector";
import { LivePill } from "@/features/football/components/live-pill";
import type { Competition, HomeFeedTab } from "@/features/football/types/domain";
import { cn } from "@/lib/utils";

export function ScoresToolbar({
  activeTab,
  onTabChange,
  competitions,
  selectedCompetitionIds,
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
  selectedCompetitionIds: string[];
  onToggleCompetition: (competitionId: string) => void;
  onClearCompetitions: () => void;
  matchesCount: number;
  liveCount: number;
  todayCount: number;
  renderDate: string;
}) {
  const { labels } = useLocale();
  const tabs: Array<{ id: HomeFeedTab; label: string }> = [
    { id: "live", label: labels.home.toolbar.live },
    { id: "today", label: labels.home.toolbar.today },
    { id: "tomorrow", label: labels.home.toolbar.tomorrow },
    { id: "favorites", label: labels.home.toolbar.favorites },
  ];

  return (
    <section className="rounded-[16px] border border-white/7 bg-[#080a0d] px-4 py-3 shadow-[0_14px_28px_rgba(0,0,0,0.16)]">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <LivePill className="text-[11px]" />
          <span className="text-[11px] text-white/46">{liveCount} {labels.home.live}</span>
          <span className="text-white/16">•</span>
          <span className="text-[11px] text-white/46">
            {todayCount} {labels.date.today.toLowerCase()}
          </span>
          <span className="text-white/16">•</span>
          <span className="text-[11px] text-white/46">
            {matchesCount} {labels.home.toolbar.visible}
          </span>
        </div>

        <div className="w-full xl:w-auto">
          <DateSelector
            referenceDate={renderDate}
            activeTab={activeTab}
            onChange={(tab) => onTabChange(tab)}
          />
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 overflow-x-auto border-t border-white/6 pt-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-semibold whitespace-nowrap transition-all",
              activeTab === tab.id
                ? "border-[var(--brand-green)] bg-[rgba(0,230,77,0.1)] text-white"
                : "border-white/8 bg-white/[0.04] text-white/52 hover:bg-white/[0.08] hover:text-white",
            )}
          >
            {tab.id === "live" ? <Radio className="size-3.5 text-[var(--brand-green)]" /> : null}
            {tab.id === "favorites" ? <Star className="size-3.5" /> : null}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2 overflow-x-auto">
        <button
          type="button"
          onClick={onClearCompetitions}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-all",
            selectedCompetitionIds.length === 0
              ? "border-[var(--brand-green)] bg-[rgba(0,230,77,0.1)] text-white"
              : "border-white/8 bg-white/[0.04] text-white/52 hover:bg-white/[0.08] hover:text-white",
          )}
        >
          {labels.home.toolbar.all}
        </button>

        {competitions.map((competition) => {
          const selected = selectedCompetitionIds.includes(competition.id);

          return (
            <button
              key={competition.id}
              type="button"
              onClick={() => onToggleCompetition(competition.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-all",
                selected
                  ? "border-[var(--brand-green)] bg-[rgba(0,230,77,0.1)] text-white"
                  : "border-white/8 bg-white/[0.04] text-white/52 hover:bg-white/[0.08] hover:text-white",
              )}
            >
              <span
                className="size-1.5 rounded-full"
                style={{
                  backgroundColor: selected ? "var(--brand-green)" : "rgba(255,255,255,0.3)",
                }}
              />
              {competition.code}
            </button>
          );
        })}
      </div>
    </section>
  );
}
