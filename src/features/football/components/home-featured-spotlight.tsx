"use client";

import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LivePill } from "@/features/football/components/live-pill";
import type { Match } from "@/features/football/types/domain";
import { formatKickoffTime } from "@/features/football/utils/dates";
import { getMatchStatusLabel } from "@/features/football/utils/match-status";
import type { LocaleMessages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

function getRecentMoment(match: Match, labels: LocaleMessages) {
  const latestEvent = [...match.events].sort((left, right) => right.minute - left.minute)[0];

  if (latestEvent) {
    return `${latestEvent.minute}' ${latestEvent.playerName}${latestEvent.secondaryText ? ` · ${latestEvent.secondaryText}` : ""}`;
  }

  if (match.isLive) {
    return `${match.minute ?? 0}' ${labels.home.spotlight.inPlayAt} ${match.venue ?? labels.common.venueTbd}`;
  }

  return `${labels.home.spotlight.kickoffAt} ${formatKickoffTime(match.startTime)}`;
}

function buildQuickGroups(matches: Match[], labels: LocaleMessages) {
  const groups = new Map<
    string,
    {
      title: string;
      timeLabel: string;
      matches: Match[];
    }
  >();

  matches.slice(0, 5).forEach((match) => {
    const key = `${match.competition.id}:${match.round ?? match.competition.country}`;

    if (!groups.has(key)) {
      groups.set(key, {
        title: `${match.competition.shortName} · ${match.round ?? match.competition.country}`,
        timeLabel: match.isLive
          ? `${match.minute ?? 0}'`
          : match.status === "NS"
            ? formatKickoffTime(match.startTime)
            : getMatchStatusLabel(match, labels.matchStatus),
        matches: [],
      });
    }

    groups.get(key)?.matches.push(match);
  });

  return [...groups.values()];
}

function QuickMatchRow({
  match,
  labels,
}: {
  match: Match;
  labels: LocaleMessages;
}) {
  const homeScoreLabel = match.status === "NS" ? "-" : String(match.homeScore);
  const awayScoreLabel = match.status === "NS" ? "-" : String(match.awayScore);

  return (
    <Link
      href={`/matches/${match.id}`}
      className={cn(
        "group flex items-center gap-2 rounded-[10px] px-2 py-2 transition-colors hover:bg-white/[0.04]",
        match.isLive && "bg-[rgba(0,230,77,0.05)]",
      )}
    >
      <div className="min-w-0 flex-1 space-y-1.5">
        {[match.homeTeam, match.awayTeam].map((team) => (
          <div key={team.id} className="flex items-center gap-2 text-[11px] text-white/74">
            <Avatar className="size-[18px] rounded-[4px] border border-white/8 bg-white/[0.04]">
              {team.crestUrl ? <AvatarImage src={team.crestUrl} alt={team.name} /> : null}
              <AvatarFallback>{team.code.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <span className="truncate">{team.shortName}</span>
          </div>
        ))}
      </div>

      <div className="min-w-[20px] text-right font-display text-[15px] font-bold leading-none text-white">
        <div>{homeScoreLabel}</div>
        <div className="mt-1 text-white/34">{awayScoreLabel}</div>
      </div>

      <div className="min-w-[32px] text-right text-[9px] font-semibold uppercase tracking-[0.12em] text-white/42">
        {match.isLive
          ? `${match.minute ?? 0}'`
          : match.status === "NS"
            ? formatKickoffTime(match.startTime)
            : getMatchStatusLabel(match, labels.matchStatus)}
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
  const { labels } = useLocale();

  if (!mainMatch) {
    return null;
  }

  const homeScoreLabel = mainMatch.status === "NS" ? "-" : String(mainMatch.homeScore);
  const awayScoreLabel = mainMatch.status === "NS" ? "-" : String(mainMatch.awayScore);
  const recentMoment = getRecentMoment(mainMatch, labels);
  const visibleStats = mainMatch.stats.slice(0, 3).map((stat) => {
    const total = Math.max(stat.home + stat.away, 1);

    return {
      ...stat,
      homeWidth: (stat.home / total) * 100,
      awayWidth: (stat.away / total) * 100,
    };
  });
  const quickGroups = buildQuickGroups(quickMatches, labels);

  return (
    <section className="grid gap-4 xl:grid-cols-[minmax(0,1.72fr)_258px]">
      <Link
        href={`/matches/${mainMatch.id}`}
        className="group relative overflow-hidden rounded-[18px] border border-white/8 bg-[#131720] p-5 shadow-[0_18px_34px_rgba(0,0,0,0.22)] transition-colors hover:border-white/12"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[linear-gradient(90deg,transparent,rgba(0,230,77,0.8),transparent)] opacity-70" />

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/44">
            <span className="rounded-[6px] bg-[#E8B84B]/20 px-1.5 py-1 text-[9px] text-[#E8B84B]">
              🏆
            </span>
            {mainMatch.competition.shortName} · {mainMatch.round ?? mainMatch.competition.country}
          </div>

          {mainMatch.isLive ? (
            <LivePill minute={mainMatch.minute} className="text-[11px]" />
          ) : (
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/46">
              {mainMatch.status === "NS"
                ? formatKickoffTime(mainMatch.startTime)
                : getMatchStatusLabel(mainMatch, labels.matchStatus)}
            </div>
          )}
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar className="size-12 rounded-[10px] border border-white/8 bg-white/[0.03]">
              {mainMatch.homeTeam.crestUrl ? (
                <AvatarImage src={mainMatch.homeTeam.crestUrl} alt={mainMatch.homeTeam.name} />
              ) : null}
              <AvatarFallback>{mainMatch.homeTeam.code.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate font-display text-[1.55rem] font-bold leading-none text-white">
                {mainMatch.homeTeam.name}
              </p>
              <p className="mt-1 text-[10px] text-white/38">{labels.common.homeTeam}</p>
            </div>
          </div>

          <div className="text-center">
            <div className="font-display text-[4.3rem] font-black leading-none tracking-tight text-white sm:text-[4.8rem]">
              <span>{homeScoreLabel}</span>
              <span className="mx-2 text-white/18">:</span>
              <span>{awayScoreLabel}</span>
            </div>
            <p className="mt-2 text-[11px] font-semibold text-[var(--brand-green)]">
              {mainMatch.isLive
                ? `${mainMatch.minute ?? 0}' ${labels.nav.live.toLowerCase()}`
                : formatKickoffTime(mainMatch.startTime)}
            </p>
          </div>

          <div className="flex min-w-0 items-center justify-start gap-3 lg:flex-row-reverse">
            <Avatar className="size-12 rounded-[10px] border border-white/8 bg-white/[0.03]">
              {mainMatch.awayTeam.crestUrl ? (
                <AvatarImage src={mainMatch.awayTeam.crestUrl} alt={mainMatch.awayTeam.name} />
              ) : null}
              <AvatarFallback>{mainMatch.awayTeam.code.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 lg:text-right">
              <p className="truncate font-display text-[1.55rem] font-bold leading-none text-white">
                {mainMatch.awayTeam.name}
              </p>
              <p className="mt-1 text-[10px] text-white/38">{labels.common.awayTeam}</p>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-r-[10px] border-l-2 border-l-[var(--brand-green)] bg-white/[0.04] px-4 py-3 text-[11px] text-white/58">
          <span className="font-semibold text-white/82">{recentMoment}</span>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {visibleStats.map((stat) => (
            <div key={stat.label}>
              <div className="mb-2 text-center text-[9px] font-semibold uppercase tracking-[0.14em] text-white/34">
                {stat.label}
              </div>
              <div className="mb-2 flex h-[3px] overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-l-full bg-[var(--brand-green)] opacity-90"
                  style={{ width: `${stat.homeWidth}%` }}
                />
                <div
                  className="h-full rounded-r-full bg-white/28"
                  style={{ width: `${stat.awayWidth}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-semibold text-white">
                <span className="text-[var(--brand-green)]">
                  {stat.home}
                  {stat.unit ?? ""}
                </span>
                <span className="text-white/56">
                  {stat.away}
                  {stat.unit ?? ""}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-[8px] border border-white/10 bg-white/[0.06] px-3 py-2 text-xs text-white/72 transition-colors group-hover:text-white">
            <span>{labels.home.featured.details}</span>
            <ArrowUpRight className="size-3.5" />
          </div>

          <div className="inline-flex items-center gap-2 rounded-[8px] border border-[rgba(0,230,77,0.25)] bg-[rgba(0,230,77,0.1)] px-3 py-2 text-[11px] font-semibold text-[var(--brand-green)]">
            <Sparkles className="size-3.5" />
            {visibleStats.length} {labels.home.featured.keyStats}
          </div>
        </div>
      </Link>

      <aside className="rounded-[16px] border border-white/7 bg-[#090b0f] px-3 py-3 shadow-[0_14px_28px_rgba(0,0,0,0.18)]">
        <div className="flex items-center justify-between gap-3 pb-2">
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/36">
            {labels.home.featured.matchDesk}
          </span>
          <div className="text-[10px] text-white/36">
            <b className="font-medium text-white/64">{liveCount}</b> {labels.home.live} ·{" "}
            <b className="font-medium text-white/64">{todayCount}</b> {labels.date.today.toLowerCase()} ·{" "}
            <b className="font-medium text-white/64">{competitionsCount}</b> {labels.common.leagues}
          </div>
        </div>

        <div className="space-y-3">
          {quickGroups.map((group) => (
            <div key={group.title}>
              <div className="mb-1 flex items-center justify-between border-b border-white/[0.05] pb-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/24">
                <span>{group.title}</span>
                <span
                  className={cn(
                    group.matches.some((match) => match.isLive) && "text-[var(--brand-green)]",
                  )}
                >
                  {group.timeLabel}
                </span>
              </div>
              <div className="space-y-1">
                {group.matches.map((match) => (
                  <QuickMatchRow key={match.id} match={match} labels={labels} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}
