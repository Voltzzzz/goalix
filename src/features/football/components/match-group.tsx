"use client";

import { useLocale } from "@/components/providers/locale-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MatchRowCompact } from "@/features/football/components/match-row-compact";
import type { Competition, Match } from "@/features/football/types/domain";

export function MatchGroup({
  competition,
  matches,
}: {
  competition: Competition;
  matches: Match[];
}) {
  const { labels } = useLocale();
  const liveMatches = matches.filter((match) => match.isLive).length;

  return (
    <section className="overflow-hidden rounded-[18px] border border-white/7 bg-[#0e1117] shadow-[0_14px_28px_rgba(0,0,0,0.18)]">
      <div className="flex items-center justify-between gap-4 border-b border-white/6 px-5 py-4">
        <div className="flex items-center gap-3">
          <Avatar className="size-10 rounded-[16px] border border-white/8 bg-white/[0.04]">
            {competition.emblemUrl ? (
              <AvatarImage src={competition.emblemUrl} alt={competition.name} />
            ) : null}
            <AvatarFallback>{competition.code.slice(0, 2)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-display text-[1.15rem] font-semibold text-white">
              {competition.shortName}
            </p>
            <p className="mt-1 text-sm text-white/46">
              {competition.country} • {competition.currentRound ?? competition.seasonLabel}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 text-right">
          {liveMatches ? (
            <span className="rounded-full border border-emerald-400/18 bg-emerald-400/[0.08] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--brand-green)]">
              {liveMatches} {labels.home.live}
            </span>
          ) : null}
          <span className="rounded-full border border-white/8 bg-black/16 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/36">
            {matches.length} {labels.common.games}
          </span>
        </div>
      </div>

      <div className="divide-y divide-white/6">
        {matches.map((match) => (
          <MatchRowCompact key={match.id} match={match} />
        ))}
      </div>
    </section>
  );
}
