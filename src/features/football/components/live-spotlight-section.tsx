"use client";

import Link from "next/link";
import { ArrowUpRight, Radio, Sparkles } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LivePill } from "@/features/football/components/live-pill";
import type { Match } from "@/features/football/types/domain";
import { formatKickoffTime } from "@/features/football/utils/dates";
import { getMatchStatusLabel } from "@/features/football/utils/match-status";
import type { LocaleMessages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

function getKeyMoment(match: Match, labels: LocaleMessages) {
  const latestEvent = [...match.events].sort((left, right) => right.minute - left.minute)[0];

  if (latestEvent) {
    return `${latestEvent.minute}' ${latestEvent.playerName}${latestEvent.secondaryText ? ` · ${latestEvent.secondaryText}` : ""}`;
  }

  if (match.isLive) {
    return `${match.minute ?? 0}' ${labels.home.spotlight.inPlayAt} ${match.venue ?? labels.common.venueTbd}`;
  }

  return `${labels.home.spotlight.startsAt} ${formatKickoffTime(match.startTime)}`;
}

function SpotlightCard({
  match,
  primary = false,
  labels,
}: {
  match: Match;
  primary?: boolean;
  labels: LocaleMessages;
}) {
  const keyMoment = getKeyMoment(match, labels);
  const homeScoreLabel = match.status === "NS" ? "-" : String(match.homeScore);
  const awayScoreLabel = match.status === "NS" ? "-" : String(match.awayScore);
  const visibleStats = match.stats.slice(0, primary ? 3 : 2);

  return (
    <Link
      href={`/matches/${match.id}`}
      className={cn(
        "group rounded-[18px] border border-white/7 bg-[#131720] p-5 shadow-[0_14px_28px_rgba(0,0,0,0.18)] transition-all hover:border-white/12",
        primary && "bg-[#151a22]",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/32">
            {match.competition.shortName}
          </p>
          <p className="mt-1 text-sm text-white/46">
            {match.competition.country} • {match.round ?? labels.common.regularSeason}
          </p>
        </div>
        {match.isLive ? (
          <LivePill minute={match.minute} className="shadow-[0_10px_24px_rgba(18,224,123,0.12)]" />
        ) : (
          <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
            {match.status === "NS"
              ? formatKickoffTime(match.startTime)
              : getMatchStatusLabel(match, labels.matchStatus)}
          </span>
        )}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
        <div className="space-y-3.5">
          {[match.homeTeam, match.awayTeam].map((team, index) => (
            <div key={team.id} className="flex items-center gap-3">
              <Avatar
                className={cn(
                  "rounded-[18px] border border-white/10 bg-white/[0.04]",
                  primary ? "size-11" : "size-10",
                )}
              >
                {team.crestUrl ? <AvatarImage src={team.crestUrl} alt={team.name} /> : null}
                <AvatarFallback>{team.code.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p
                  className={cn(
                    "truncate font-semibold",
                    primary ? "text-[1.06rem]" : "text-base",
                    index === 0 ? "text-white" : "text-white/76",
                  )}
                >
                  {team.name}
                </p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-white/32">
                  {team.code}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          className={cn(
            "rounded-[24px] border border-white/10 bg-black/16 px-5 py-4 text-center",
            primary && "px-6 py-5",
          )}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/28">
            {labels.home.spotlight.score}
          </p>
          <div
            className={cn(
              "mt-2 font-display font-semibold tracking-tight text-white",
              primary ? "text-[2.9rem]" : "text-[2.2rem]",
            )}
          >
            <span>{homeScoreLabel}</span>
            <span className="mx-2 text-white/18">:</span>
            <span>{awayScoreLabel}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-[20px] border border-white/8 bg-white/[0.03] px-4 py-3.5">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/30">
          <Sparkles className="size-3.5 text-[var(--brand-green)]" />
          {labels.home.spotlight.keyMoment}
        </div>
        <p className="mt-2 text-sm leading-6 text-white/72">{keyMoment}</p>
      </div>

      {visibleStats.length ? (
        <div className={cn("mt-3 grid gap-2", primary ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
          {visibleStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[18px] border border-white/8 bg-black/12 px-3 py-3"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/28">
                {stat.label}
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                {stat.home}
                {stat.unit ?? ""}
                <span className="mx-1.5 text-white/24">-</span>
                {stat.away}
                {stat.unit ?? ""}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-4 flex items-center justify-between gap-3 text-white/36">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em]">
          <Radio className="size-3.5 text-[var(--brand-green)]" />
          {match.venue ?? labels.home.spotlight.matchCentre}
        </div>
        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/64" />
      </div>
    </Link>
  );
}

export function LiveSpotlightSection({
  matches,
  title,
  description,
}: {
  matches: Match[];
  title?: string;
  description?: string;
}) {
  const { labels } = useLocale();

  if (!matches.length) {
    return null;
  }

  return (
    <section className="rounded-[18px] border border-white/7 bg-[#0e1117] p-4 shadow-[0_14px_28px_rgba(0,0,0,0.18)] sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/58">
            <Radio className="size-3.5 text-[var(--brand-green)]" />
            {labels.home.spotlight.radar}
          </div>
          <h2 className="mt-3 font-display text-[1.45rem] font-semibold text-white sm:text-[1.7rem]">
            {title ?? labels.home.spotlightLiveTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#AFC1D4]">
            {description ?? labels.home.spotlightLiveDescription}
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-black/16 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/42">
          {matches.length} {labels.home.spotlight.featuredGames}
        </div>
      </div>

      <div
        className={cn(
          "mt-5 grid gap-4",
          matches.length > 1
            ? "xl:grid-cols-[minmax(0,1.18fr)_minmax(320px,0.82fr)]"
            : "xl:grid-cols-1",
        )}
      >
        {matches.slice(0, 2).map((match, index) => (
          <SpotlightCard key={match.id} match={match} primary={index === 0} labels={labels} />
        ))}
      </div>
    </section>
  );
}
