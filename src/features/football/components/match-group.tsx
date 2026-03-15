import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Competition, Match } from "@/features/football/types/domain";
import { MatchRowCompact } from "@/features/football/components/match-row-compact";

export function MatchGroup({
  competition,
  matches,
}: {
  competition: Competition;
  matches: Match[];
}) {
  const liveMatches = matches.filter((match) => match.isLive).length;

  return (
    <section className="overflow-hidden rounded-[24px] border border-white/6 bg-[#0B1623] shadow-[0_14px_26px_rgba(0,0,0,0.14)]">
      <div className="flex items-center justify-between gap-4 border-b border-white/6 px-5 py-4">
        <div className="flex items-center gap-3">
          <Avatar className="size-10 rounded-[16px] bg-white/[0.03]">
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

        <div className="text-right">
          {liveMatches ? (
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--brand-green)]">
              {liveMatches} live
            </div>
          ) : null}
          <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/32">
            {matches.length} jogos
          </div>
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
