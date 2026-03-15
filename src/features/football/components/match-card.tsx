import Link from "next/link";
import { MapPin, Waves } from "lucide-react";

import { CompetitionBadge } from "@/components/shared/competition-badge";
import { LiveBadge } from "@/components/shared/live-badge";
import { ScoreBlock } from "@/components/shared/score-block";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Match } from "@/features/football/types/domain";
import { formatKickoffTime } from "@/features/football/utils/dates";
import { getMatchStatusLabel } from "@/features/football/utils/match-status";

function TeamChip({ label, code }: { label: string; code: string }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar className="size-10 rounded-2xl">
        <AvatarFallback>{code.slice(0, 2)}</AvatarFallback>
      </Avatar>
      <div>
        <p className="text-sm font-semibold text-white">{label}</p>
        <p className="text-xs uppercase tracking-[0.18em] text-white/34">{code}</p>
      </div>
    </div>
  );
}

export function MatchCard({ match }: { match: Match }) {
  return (
    <Link
      href={`/matches/${match.id}`}
      className="group block rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.03))] p-5 shadow-[0_22px_50px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-0.5 hover:border-white/16 hover:shadow-[0_28px_70px_rgba(0,0,0,0.32)]"
    >
      <div className="flex flex-wrap items-center gap-2">
        <CompetitionBadge competition={match.competition} />
        {match.isLive ? (
          <LiveBadge minute={match.minute} />
        ) : (
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
            {match.status === "NS"
              ? formatKickoffTime(match.startTime)
              : getMatchStatusLabel(match)}
          </span>
        )}
      </div>

      <div className="mt-5 flex items-center gap-4">
        <div className="flex-1 space-y-4">
          <TeamChip label={match.homeTeam.name} code={match.homeTeam.code} />
          <TeamChip label={match.awayTeam.name} code={match.awayTeam.code} />
        </div>
        <ScoreBlock homeScore={match.homeScore} awayScore={match.awayScore} compact />
      </div>

      <div className="mt-5 grid gap-3 border-t border-white/8 pt-4 text-xs text-white/42 sm:grid-cols-2">
        <div className="flex items-center gap-2">
          <MapPin className="size-3.5" />
          {match.venue ?? "Estádio por confirmar"}
        </div>
        <div className="flex items-center gap-2">
          <Waves className="size-3.5" />
          {match.round ?? "Fase regular"}
        </div>
      </div>
    </Link>
  );
}
