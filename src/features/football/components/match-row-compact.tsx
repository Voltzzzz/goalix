"use client";

import Link from "next/link";

import { useLocale } from "@/components/providers/locale-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LivePill } from "@/features/football/components/live-pill";
import type { Match } from "@/features/football/types/domain";
import { formatKickoffTime } from "@/features/football/utils/dates";
import { getMatchStatusLabel } from "@/features/football/utils/match-status";
import { cn } from "@/lib/utils";

function TeamCell({
  name,
  code,
  crestUrl,
  muted = false,
}: {
  name: string;
  code: string;
  crestUrl?: string;
  muted?: boolean;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar className="size-8 rounded-xl border border-white/8 bg-white/[0.03]">
        {crestUrl ? <AvatarImage src={crestUrl} alt={name} /> : null}
        <AvatarFallback>{code.slice(0, 2)}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <span
          className={`block truncate font-medium ${muted ? "text-white/72" : "text-white"}`}
        >
          {name}
        </span>
        <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/28">
          {code}
        </span>
      </div>
    </div>
  );
}

export function MatchRowCompact({ match }: { match: Match }) {
  const { labels } = useLocale();
  const homeScoreLabel = match.status === "NS" ? "-" : String(match.homeScore);
  const awayScoreLabel = match.status === "NS" ? "-" : String(match.awayScore);
  const statusLabel =
    match.status === "NS"
      ? formatKickoffTime(match.startTime)
      : getMatchStatusLabel(match, labels.matchStatus);
  const phaseLabel = match.isLive
    ? labels.nav.live
    : match.status === "NS"
      ? labels.matchStatus.kickoff
      : getMatchStatusLabel(match, labels.matchStatus);

  return (
    <Link
      href={`/matches/${match.id}`}
      className={cn(
        "group relative grid min-h-[98px] grid-cols-[78px_minmax(0,1fr)_74px] items-center gap-4 rounded-[18px] px-4 py-4 text-sm transition-all hover:bg-[#101D2C]",
        match.isLive && "bg-white/[0.01]",
      )}
    >
      {match.isLive ? (
        <div className="absolute bottom-4 left-0 top-4 w-px bg-[linear-gradient(180deg,transparent,rgba(25,242,138,0.5),transparent)]" />
      ) : null}

      <div className="space-y-2">
        {match.isLive ? (
          <LivePill minute={match.minute} />
        ) : (
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/38">
            {statusLabel}
          </div>
        )}

        <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/24">
          {phaseLabel}
        </div>
      </div>

      <div className="min-w-0 space-y-3.5">
        <div className="flex items-center gap-3">
          <TeamCell
            name={match.homeTeam.shortName}
            code={match.homeTeam.code}
            crestUrl={match.homeTeam.crestUrl}
          />
        </div>
        <div className="flex items-center gap-3">
          <TeamCell
            name={match.awayTeam.shortName}
            code={match.awayTeam.code}
            crestUrl={match.awayTeam.crestUrl}
            muted
          />
        </div>
      </div>

      <div className="flex flex-col items-end gap-1.5">
        <div className="text-right font-display text-[1.85rem] font-semibold leading-none text-white">
          {homeScoreLabel}
        </div>
        <div className="text-right font-display text-[1.85rem] font-semibold leading-none text-white/70">
          {awayScoreLabel}
        </div>
        <div className="max-w-[74px] pt-1 text-right text-[10px] font-semibold uppercase tracking-[0.18em] text-white/28 transition-colors group-hover:text-white/46">
          {match.round ?? match.competition.code}
        </div>
      </div>
    </Link>
  );
}
