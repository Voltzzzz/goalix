import { CalendarDays, MapPin, Sparkles } from "lucide-react";

import { CompetitionBadge } from "@/components/shared/competition-badge";
import { LiveBadge } from "@/components/shared/live-badge";
import { ScoreBlock } from "@/components/shared/score-block";
import { TeamFormStrip } from "@/components/shared/team-form-strip";
import { formatKickoffTime, formatMatchDate } from "@/features/football/utils/dates";
import type { Match } from "@/features/football/types/domain";

export function FeaturedMatchHero({ match }: { match: Match }) {
  return (
    <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(57,208,122,0.14),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.03))] p-6 sm:p-7">
      <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,rgba(20,120,255,0.16),transparent_52%)]" />
      <div className="relative z-10">
        <div className="flex flex-wrap items-center gap-2">
          <CompetitionBadge competition={match.competition} />
          {match.isLive ? (
            <LiveBadge minute={match.minute} />
          ) : (
            <div className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
              {formatKickoffTime(match.startTime)}
            </div>
          )}
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <div className="space-y-4">
            <p className="text-sm font-semibold text-white/56">Casa</p>
            <div>
              <h1 className="font-display text-3xl font-semibold text-white sm:text-4xl">
                {match.homeTeam.name}
              </h1>
              <p className="mt-2 text-sm uppercase tracking-[0.22em] text-white/32">
                {match.homeTeam.code}
              </p>
            </div>
            <TeamFormStrip form={match.homeTeam.form} />
          </div>

          <ScoreBlock homeScore={match.homeScore} awayScore={match.awayScore} />

          <div className="space-y-4 lg:text-right">
            <p className="text-sm font-semibold text-white/56">Fora</p>
            <div>
              <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
                {match.awayTeam.name}
              </h2>
              <p className="mt-2 text-sm uppercase tracking-[0.22em] text-white/32">
                {match.awayTeam.code}
              </p>
            </div>
            <div className="lg:ml-auto">
              <TeamFormStrip form={match.awayTeam.form} />
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-3 text-sm text-white/48 sm:grid-cols-3">
          <div className="flex items-center gap-2 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
            <CalendarDays className="size-4 text-[var(--accent)]" />
            {formatMatchDate(match.startTime)} • {formatKickoffTime(match.startTime)}
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
            <MapPin className="size-4 text-[var(--accent)]" />
            {match.venue ?? "Estádio por confirmar"}
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
            <Sparkles className="size-4 text-[var(--accent)]" />
            Espaço reservado para odds e insights IA
          </div>
        </div>
      </div>
    </div>
  );
}
