import Link from "next/link";
import { ArrowUpRight, Clock3, Radio, Sparkles } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Match } from "@/features/football/types/domain";
import { formatKickoffTime } from "@/features/football/utils/dates";
import { getMatchStatusLabel } from "@/features/football/utils/match-status";
import { LivePill } from "@/features/football/components/live-pill";
import { cn } from "@/lib/utils";

function getKeyMoment(match: Match) {
  const latestEvent = [...match.events].sort((left, right) => right.minute - left.minute)[0];

  if (latestEvent) {
    return `${latestEvent.minute}' ${latestEvent.playerName}${latestEvent.secondaryText ? ` · ${latestEvent.secondaryText}` : ""}`;
  }

  if (match.isLive) {
    return `${match.minute ?? 0}' de jogo • ${match.venue ?? "Estádio por confirmar"}`;
  }

  return `Arranque às ${formatKickoffTime(match.startTime)}`;
}

function SpotlightCard({
  match,
  primary = false,
}: {
  match: Match;
  primary?: boolean;
}) {
  const keyMoment = getKeyMoment(match);
  const homeScoreLabel = match.status === "NS" ? "-" : String(match.homeScore);
  const awayScoreLabel = match.status === "NS" ? "-" : String(match.awayScore);

  return (
    <Link
      href={`/matches/${match.id}`}
      className={cn(
        "group rounded-[24px] border border-white/6 bg-[#0B1623] p-5 shadow-[0_16px_30px_rgba(0,0,0,0.16)] transition-colors hover:border-white/10",
        primary && "bg-[#0C1520]",
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/34">
              {match.competition.shortName}
            </p>
            <p className="mt-1 text-sm text-white/48">
              {match.competition.country} • {match.round ?? "Fase regular"}
            </p>
          </div>
          {match.isLive ? (
            <LivePill
              minute={match.minute}
              className="shadow-[0_8px_20px_rgba(57,208,122,0.12)]"
            />
          ) : (
            <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
              {match.status === "NS"
                ? formatKickoffTime(match.startTime)
                : getMatchStatusLabel(match)}
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-[1fr_auto] gap-5">
          <div className="space-y-3.5">
            {[match.homeTeam, match.awayTeam].map((team, index) => (
              <div key={team.id} className="flex items-center gap-3">
                <Avatar
                  className={cn(
                    "rounded-2xl border border-white/8 bg-white/[0.03]",
                    primary ? "size-11" : "size-10",
                  )}
                >
                  {team.crestUrl ? (
                    <AvatarImage src={team.crestUrl} alt={team.name} />
                  ) : null}
                  <AvatarFallback>{team.code.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p
                    className={`truncate font-semibold ${primary ? "text-[1.05rem]" : "text-base"} ${index === 0 ? "text-white" : "text-white/76"}`}
                  >
                    {team.name}
                  </p>
                  <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-white/34">
                    {team.code}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className={cn("min-w-[96px] text-center", primary && "min-w-[108px]")}>
            <div
              className={cn(
                "font-display font-semibold tracking-tight text-white",
                primary ? "text-[2.8rem]" : "text-[2.05rem]",
              )}
            >
              <span>{homeScoreLabel}</span>
              <span className="mx-2 text-white/20">:</span>
              <span>{awayScoreLabel}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 border-t border-white/6 pt-4 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-white/46">
              <Radio className="size-4 text-[var(--accent)]" />
              {match.venue ?? "Estádio por confirmar"}
            </div>
            <div className="max-w-full text-sm text-white/58">
              <Sparkles className="size-3.5 text-[var(--brand-green)]" />
              <span className="ml-2 truncate align-middle">{keyMoment}</span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-white/34">
            {!match.isLive ? (
              <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em]">
                <Clock3 className="size-3.5" />
                {formatKickoffTime(match.startTime)}
              </div>
            ) : null}
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/62" />
          </div>
        </div>
      </div>
    </Link>
  );
}

export function LiveSpotlightSection({
  matches,
  title = "Ao vivo em destaque",
  description = "Partidas com mais ritmo agora, com mais espaço para score e contexto.",
}: {
  matches: Match[];
  title?: string;
  description?: string;
}) {
  if (!matches.length) {
    return null;
  }

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/34">
            Live Focus
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-white">
            {title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-white/48">{description}</p>
        </div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/30">
          {matches.length} jogos
        </div>
      </div>

      <div
        className={cn(
          "grid gap-4",
          matches.length > 1
            ? "xl:grid-cols-[minmax(0,1.18fr)_minmax(300px,0.82fr)]"
            : "xl:grid-cols-1",
        )}
      >
        {matches.slice(0, 2).map((match, index) => (
          <SpotlightCard key={match.id} match={match} primary={index === 0} />
        ))}
      </div>
    </section>
  );
}
