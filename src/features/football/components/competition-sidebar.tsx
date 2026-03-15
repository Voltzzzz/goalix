"use client";

import { ChevronRight, Layers3 } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Competition } from "@/features/football/types/domain";
import { cn } from "@/lib/utils";

export function CompetitionSidebar({
  items,
  selectedCompetitionIds,
  onToggleCompetition,
  onClearCompetitions,
}: {
  items: Array<{
    competition: Competition;
    totalMatches: number;
    liveMatches: number;
  }>;
  selectedCompetitionIds: string[];
  onToggleCompetition: (competitionId: string) => void;
  onClearCompetitions: () => void;
}) {
  const { labels } = useLocale();

  return (
    <aside className="hidden xl:block">
      <div className="sticky top-[96px] rounded-[18px] border border-white/7 bg-[#0e1117] p-5 shadow-[0_14px_28px_rgba(0,0,0,0.18)]">
        <div className="mb-4 border-b border-white/6 pb-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/34">
                <Layers3 className="size-3.5 text-[var(--brand-green)]" />
                {labels.home.competitionSidebar.title}
              </div>
              <h3 className="mt-2 font-display text-[1.15rem] font-semibold text-white">
                {labels.home.competitionSidebar.subtitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClearCompetitions}
              className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40 transition-colors hover:border-white/16 hover:text-white/72"
            >
              {labels.home.competitionSidebar.clear}
            </button>
          </div>

          <p className="mt-2 text-sm leading-6 text-white/44">
            {items.length} {labels.common.leagues} {labels.home.competitionSidebar.helper}
          </p>
        </div>

        <div className="space-y-1.5">
          {items.map((item) => {
            const selected = selectedCompetitionIds.includes(item.competition.id);

            return (
              <button
                key={item.competition.id}
                type="button"
                onClick={() => onToggleCompetition(item.competition.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-[18px] border px-3 py-3 text-left transition-all",
                  selected
                    ? "border-[var(--brand-green)]/24 bg-[rgba(0,230,77,0.08)] text-white shadow-[0_14px_28px_rgba(0,230,77,0.08)]"
                    : "border-transparent bg-transparent text-[#8EA0B5] hover:border-white/8 hover:bg-white/[0.03] hover:text-white",
                )}
              >
                <Avatar className="size-9 rounded-[16px] border border-white/8 bg-white/[0.03]">
                  {item.competition.emblemUrl ? (
                    <AvatarImage
                      src={item.competition.emblemUrl}
                      alt={item.competition.name}
                    />
                  ) : null}
                  <AvatarFallback>{item.competition.code.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {item.competition.shortName}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-xs",
                      selected ? "text-white/64" : "text-white/36",
                    )}
                  >
                    {item.totalMatches} {labels.home.competitionSidebar.games} • {item.competition.country}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {item.liveMatches ? (
                    <span className="rounded-full border border-emerald-400/18 bg-emerald-400/[0.08] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-green)]">
                      {item.liveMatches}
                    </span>
                  ) : null}
                  <ChevronRight
                    className={cn(
                      "size-4",
                      selected ? "text-white/62" : "text-white/24",
                    )}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
