import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CompetitionBadge } from "@/components/shared/competition-badge";
import { LiveBadge } from "@/components/shared/live-badge";
import { formatKickoffTime } from "@/features/football/utils/dates";
import { getMatchStatusLabel } from "@/features/football/utils/match-status";
import type { Match } from "@/features/football/types/domain";

export function MatchRow({ match }: { match: Match }) {
  return (
    <Link
      href={`/matches/${match.id}`}
      className="group flex items-center gap-4 rounded-[26px] border border-white/8 bg-white/[0.03] p-4 transition-all hover:border-white/14 hover:bg-white/[0.05] hover:shadow-[0_18px_50px_rgba(0,0,0,0.24)]"
    >
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <CompetitionBadge competition={match.competition} />
          {match.isLive ? (
            <LiveBadge minute={match.minute} />
          ) : (
            <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">
              {match.status === "NS"
                ? formatKickoffTime(match.startTime)
                : getMatchStatusLabel(match)}
            </span>
          )}
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-6">
            <span className="text-sm font-semibold text-white">{match.homeTeam.name}</span>
            <span className="font-display text-xl font-semibold text-white">
              {match.homeScore}
            </span>
          </div>
          <div className="flex items-center justify-between gap-6">
            <span className="text-sm font-semibold text-white/72">
              {match.awayTeam.name}
            </span>
            <span className="font-display text-xl font-semibold text-white/72">
              {match.awayScore}
            </span>
          </div>
        </div>
      </div>
      <ArrowUpRight className="ml-auto size-4 text-white/24 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/54" />
    </Link>
  );
}
