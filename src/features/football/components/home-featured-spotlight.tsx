import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LivePill } from "@/features/football/components/live-pill";
import type { Match } from "@/features/football/types/domain";
import { formatKickoffTime } from "@/features/football/utils/dates";
import { getMatchStatusLabel } from "@/features/football/utils/match-status";
import { cn } from "@/lib/utils";

function getRecentMoment(match: Match) {
  const latestEvent = [...match.events].sort((left, right) => right.minute - left.minute)[0];

  if (latestEvent) {
    return `${latestEvent.minute}' ${latestEvent.playerName}${latestEvent.secondaryText ? ` · ${latestEvent.secondaryText}` : ""}`;
  }

  if (match.isLive) {
    return `${match.minute ?? 0}' em jogo no ${match.venue ?? "estádio por confirmar"}`;
  }

  return `Pontapé de saída às ${formatKickoffTime(match.startTime)}`;
}

function QuickMatchRow({ match }: { match: Match }) {
  const homeScoreLabel = match.status === "NS" ? "-" : String(match.homeScore);
  const awayScoreLabel = match.status === "NS" ? "-" : String(match.awayScore);

  return (
    <Link
      href={`/matches/${match.id}`}
      className="group block border-b border-white/6 py-3 last:border-b-0"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-white/34">
            {match.competition.shortName} · {match.round ?? match.competition.country}
          </p>
          <div className="mt-3 space-y-2.5">
            {[match.homeTeam, match.awayTeam].map((team, index) => (
              <div key={team.id} className="flex items-center gap-2.5">
                <Avatar className="size-7 rounded-xl bg-white/[0.03]">
                  {team.crestUrl ? <AvatarImage src={team.crestUrl} alt={team.name} /> : null}
                  <AvatarFallback>{team.code.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <span
                  className={cn(
                    "truncate text-sm font-medium",
                    index === 0 ? "text-white" : "text-white/74",
                  )}
                >
                  {team.shortName}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-[58px] text-right">
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/34">
            {match.isLive
              ? `${match.minute ?? 0}'`
              : match.status === "NS"
                ? formatKickoffTime(match.startTime)
                : getMatchStatusLabel(match)}
          </div>
          <div className="mt-3 font-display text-[1.45rem] font-semibold leading-none text-white">
            {homeScoreLabel}
          </div>
          <div className="mt-1 font-display text-[1.45rem] font-semibold leading-none text-white/70">
            {awayScoreLabel}
          </div>
        </div>
      </div>
    </Link>
  );
}

export function HomeFeaturedSpotlight({
  mainMatch,
  quickMatches,
  liveCount,
  todayCount,
  competitionsCount,
}: {
  mainMatch: Match | null;
  quickMatches: Match[];
  liveCount: number;
  todayCount: number;
  competitionsCount: number;
}) {
  if (!mainMatch) {
    return null;
  }

  const homeScoreLabel = mainMatch.status === "NS" ? "-" : String(mainMatch.homeScore);
  const awayScoreLabel = mainMatch.status === "NS" ? "-" : String(mainMatch.awayScore);
  const recentMoment = getRecentMoment(mainMatch);
  const visibleStats = mainMatch.stats.slice(0, 3);

  return (
    <section className="grid gap-5 xl:grid-cols-[minmax(0,1.62fr)_300px]">
      <Link
        href={`/matches/${mainMatch.id}`}
        className="group rounded-[24px] border border-white/6 bg-[#0B1623] px-5 py-5 shadow-[0_16px_30px_rgba(0,0,0,0.16)] transition-colors hover:border-white/10 sm:px-6 sm:py-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/32">
              {mainMatch.competition.shortName} · {mainMatch.round ?? mainMatch.competition.country}
            </p>
            <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/42">
              {mainMatch.isLive ? "Jogo principal ao vivo" : "Jogo principal do momento"}
            </p>
          </div>

          {mainMatch.isLive ? (
            <LivePill minute={mainMatch.minute} />
          ) : (
            <div className="text-right text-[11px] font-semibold uppercase tracking-[0.16em] text-white/42">
              {mainMatch.status === "NS"
                ? formatKickoffTime(mainMatch.startTime)
                : getMatchStatusLabel(mainMatch)}
            </div>
          )}
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <div className="flex min-w-0 items-center gap-4">
            <Avatar className="size-14 rounded-[18px] bg-white/[0.03] sm:size-16">
              {mainMatch.homeTeam.crestUrl ? (
                <AvatarImage src={mainMatch.homeTeam.crestUrl} alt={mainMatch.homeTeam.name} />
              ) : null}
              <AvatarFallback>{mainMatch.homeTeam.code.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate font-display text-[1.45rem] font-semibold text-white sm:text-[1.75rem]">
                {mainMatch.homeTeam.name}
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/28">
                {mainMatch.homeTeam.code}
              </p>
            </div>
          </div>

          <div className="text-center">
            <div className="font-display text-[3.7rem] font-semibold leading-none tracking-tight text-white sm:text-[4.85rem]">
              <span>{homeScoreLabel}</span>
              <span className="mx-3 text-white/16">:</span>
              <span>{awayScoreLabel}</span>
            </div>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/34">
              {mainMatch.isLive
                ? `${mainMatch.minute ?? 0}' ao vivo`
                : formatKickoffTime(mainMatch.startTime)}
            </p>
          </div>

          <div className="flex min-w-0 items-center justify-start gap-4 lg:justify-end">
            <div className="min-w-0 text-left lg:text-right">
              <p className="truncate font-display text-[1.45rem] font-semibold text-white sm:text-[1.75rem]">
                {mainMatch.awayTeam.name}
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/28">
                {mainMatch.awayTeam.code}
              </p>
            </div>
            <Avatar className="size-14 rounded-[18px] bg-white/[0.03] sm:size-16">
              {mainMatch.awayTeam.crestUrl ? (
                <AvatarImage src={mainMatch.awayTeam.crestUrl} alt={mainMatch.awayTeam.name} />
              ) : null}
              <AvatarFallback>{mainMatch.awayTeam.code.slice(0, 2)}</AvatarFallback>
            </Avatar>
          </div>
        </div>

        <div className="mt-8 border-t border-white/6 pt-4">
          <p className="text-[15px] text-white/66">{recentMoment}</p>

          {visibleStats.length ? (
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/48">
              {visibleStats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <span className="text-white/28">{stat.label}</span>
                  <span className="font-semibold text-white">
                    {stat.home}
                    {stat.unit ?? ""} - {stat.away}
                    {stat.unit ?? ""}
                  </span>
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white/56 transition-colors group-hover:text-white/78">
            <span>Abrir detalhe do jogo</span>
            <ArrowUpRight className="size-4" />
          </div>
        </div>
      </Link>

      <aside className="rounded-[22px] border border-white/6 bg-[#0B1623] px-5 py-5 shadow-[0_16px_30px_rgba(0,0,0,0.14)]">
        <div className="flex items-end justify-between gap-3 border-b border-white/6 pb-4">
          <div>
            <BrandLogo width={98} className="opacity-92" />
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/34">
              {liveCount} live · {todayCount} hoje · {competitionsCount} ligas
            </p>
          </div>
          <div className="text-right text-[11px] font-medium text-white/42">
            Match desk
          </div>
        </div>

        <div className="mt-2">
          {quickMatches.slice(0, 3).map((match) => (
            <QuickMatchRow key={match.id} match={match} />
          ))}
        </div>
      </aside>
    </section>
  );
}
