"use client";

import { ChevronRight } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Competition } from "@/features/football/types/domain";
import { cn } from "@/lib/utils";

export function CompetitionSidebar({
  items,
  selectedCompetitionCodes,
  onToggleCompetition,
  onClearCompetitions,
}: {
  items: Array<{
    competition: Competition;
    totalMatches: number;
    liveMatches: number;
  }>;
  selectedCompetitionCodes: string[];
  onToggleCompetition: (competitionCode: string) => void;
  onClearCompetitions: () => void;
}) {
  return (
    <aside className="hidden xl:block">
      <div className="sticky top-[96px] rounded-[24px] border border-white/6 bg-[#0B1623] p-5 shadow-[0_16px_30px_rgba(0,0,0,0.16)]">
        <div className="mb-4 border-b border-white/6 pb-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/32">
                Competições
              </p>
              <h3 className="mt-2 font-display text-[1.15rem] font-semibold text-white">
                Filtra o feed
              </h3>
            </div>
            <button
              type="button"
              onClick={onClearCompetitions}
              className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/34 transition-colors hover:text-white/64"
            >
              limpar
            </button>
          </div>

          <p className="mt-2 text-sm leading-6 text-white/44">
            {items.length} ligas disponíveis para afinar o centro de jogos.
          </p>
        </div>

        <div className="space-y-1">
          {items.map((item) => {
            const selected = selectedCompetitionCodes.includes(item.competition.code);

            return (
              <button
                key={item.competition.id}
                type="button"
                onClick={() => onToggleCompetition(item.competition.code)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-[16px] px-3 py-3 text-left transition-all",
                  selected
                    ? "border-l-2 border-l-[var(--brand-green)] bg-white/[0.02] text-white"
                    : "border-transparent bg-transparent text-[#8EA0B5] hover:bg-[#101D2C] hover:text-white",
                )}
              >
                <Avatar className="size-9 rounded-[16px] bg-white/[0.03]">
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
                    {item.totalMatches} jogos • {item.competition.country}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {item.liveMatches ? (
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-green)]">
                      {item.liveMatches} live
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
