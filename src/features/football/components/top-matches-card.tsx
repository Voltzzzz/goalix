"use client";

import Link from "next/link";
import { ArrowUpRight, Radio } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Match } from "@/features/football/types/domain";
import { formatKickoffTime } from "@/features/football/utils/dates";
import { getMatchStatusLabel } from "@/features/football/utils/match-status";
import { cn } from "@/lib/utils";

function EditorialMatchRow({
  match,
  emphasis = false,
}: {
  match: Match;
  emphasis?: boolean;
}) {
  const { labels } = useLocale();
  const homeScoreLabel = match.status === "NS" ? "-" : String(match.homeScore);
  const awayScoreLabel = match.status === "NS" ? "-" : String(match.awayScore);

  return (
    <Link
      href={`/matches/${match.id}`}
      className={cn(
        "group block rounded-[18px] border border-transparent px-3 py-3 transition-all hover:border-white/10 hover:bg-white/[0.04]",
        emphasis && "border-emerald-400/16 bg-emerald-400/[0.04]",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-white/32">
            {match.competition.shortName} · {match.round ?? match.competition.country}
          </p>

          <div className="mt-3 space-y-2.5">
            {[match.homeTeam, match.awayTeam].map((team, index) => (
              <div key={team.id} className="flex items-center gap-2.5">
                <Avatar className="size-7 rounded-xl border border-white/8 bg-white/[0.03]">
                  {team.crestUrl ? <AvatarImage src={team.crestUrl} alt={team.name} /> : null}
                  <AvatarFallback>{team.code.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <span
                  className={cn(
                    "truncate text-sm font-medium",
                    index === 0 ? "text-white" : "text-white/72",
                  )}
                >
                  {team.shortName}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-[62px] text-right">
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/34">
            {match.isLive
              ? `${match.minute ?? 0}'`
              : match.status === "NS"
                ? formatKickoffTime(match.startTime)
                : getMatchStatusLabel(match, labels.matchStatus)}
          </div>
          <div className="mt-3 font-display text-[1.55rem] font-semibold leading-none text-white">
            {homeScoreLabel}
          </div>
          <div className="mt-1 font-display text-[1.55rem] font-semibold leading-none text-white/70">
            {awayScoreLabel}
          </div>
        </div>
      </div>

      <div className="mt-3 inline-flex items-center gap-2 text-[11px] text-white/38 transition-colors group-hover:text-white/58">
        <span className="truncate">{match.venue ?? labels.home.spotlight.matchCentre}</span>
        <ArrowUpRight className="size-3.5" />
      </div>
    </Link>
  );
}

export function TopMatchesCard({ matches }: { matches: Match[] }) {
  const { labels } = useLocale();

  if (!matches.length) {
    return null;
  }

  return (
    <section className="rounded-[18px] border border-white/7 bg-[#0e1117] px-5 py-5 shadow-[0_14px_28px_rgba(0,0,0,0.18)]">
      <div className="flex items-end justify-between gap-3 border-b border-white/6 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/34">
            <Radio className="size-3.5 text-[var(--brand-green)]" />
            {labels.home.topMatches.highlights}
          </div>
          <h3 className="mt-2 font-display text-[1.15rem] font-semibold text-white">
            {labels.home.topMatches.gamesInFocus}
          </h3>
        </div>
        <p className="rounded-full border border-white/8 bg-black/16 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/32">
          {matches.length} {labels.home.topMatches.inFocus}
        </p>
      </div>

      <div className="mt-3 space-y-1.5">
        {matches.map((match, index) => (
          <EditorialMatchRow key={match.id} match={match} emphasis={index === 0} />
        ))}
      </div>
    </section>
  );
}
