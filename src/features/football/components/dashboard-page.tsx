"use client";

import Link from "next/link";
import { useQueries } from "@tanstack/react-query";
import type { ComponentType } from "react";
import {
  ArrowUpRight,
  BellRing,
  Bookmark,
  CalendarClock,
  LayoutDashboard,
  Radio,
  ShieldCheck,
  Star,
  Trophy,
  Zap,
} from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { PageContainer } from "@/components/shared/page-container";
import { SectionHeader } from "@/components/shared/section-header";
import { StatCard } from "@/components/shared/stat-card";
import { TeamFormStrip } from "@/components/shared/team-form-strip";
import { Card, CardContent } from "@/components/ui/card";
import { footballQueries } from "@/features/football/api/queries";
import { MatchRowCompact } from "@/features/football/components/match-row-compact";
import { MiniStandingsCard } from "@/features/football/components/mini-standings-card";
import { useHomeFeed } from "@/features/football/hooks/use-home-feed";
import type { Competition, Match, Team } from "@/features/football/types/domain";
import { formatKickoffTime } from "@/features/football/utils/dates";
import { useUiStore } from "@/store/ui-store";

function uniqueMatches(matches: Match[]) {
  return matches.filter(
    (match, index, collection) =>
      collection.findIndex((candidate) => candidate.id === match.id) === index,
  );
}

function teamHref(team: Team) {
  return team.slug ? `/teams/${team.slug}` : `/search?q=${encodeURIComponent(team.name)}`;
}

function competitionHref(competition: Competition) {
  return competition.slug
    ? `/competitions/${competition.slug}`
    : `/search?q=${encodeURIComponent(competition.name)}`;
}

function QuickActionCard({
  href,
  icon: Icon,
  title,
  description,
}: {
  href: string;
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  const { labels } = useLocale();

  return (
    <Link
      href={href}
      className="group rounded-[22px] border border-white/8 bg-white/[0.03] p-4 transition-all hover:border-white/14 hover:bg-white/[0.05]"
    >
      <Icon className="size-5 text-[var(--accent)]" />
      <p className="mt-4 text-sm font-semibold text-white">{title}</p>
      <p className="mt-2 text-sm leading-6 text-white/48">{description}</p>
      <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/42 transition-colors group-hover:text-white/72">
        {labels.dashboard.actions.open}
        <ArrowUpRight className="size-3.5" />
      </div>
    </Link>
  );
}

function FavoriteTeamCard({ team }: { team: Team }) {
  const { labels } = useLocale();

  return (
    <Link
      href={teamHref(team)}
      className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4 transition-all hover:border-white/14 hover:bg-white/[0.05]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
            {labels.dashboard.cards.savedTeam}
          </div>
          <h3 className="mt-4 font-display text-[1.35rem] font-semibold text-white">
            {team.name}
          </h3>
          <p className="mt-1 text-sm text-white/46">{team.country}</p>
        </div>
        <div className="rounded-[18px] border border-white/8 bg-black/20 px-3 py-2 text-right">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/32">
            {labels.dashboard.cards.code}
          </p>
          <p className="mt-1 font-display text-xl font-semibold text-white">{team.code}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-[18px] border border-white/8 bg-black/16 px-3.5 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/30">
            {labels.dashboard.cards.coach}
          </p>
          <p className="mt-2 text-sm font-medium text-white">
            {team.coach ?? labels.common.toBeDefined}
          </p>
        </div>
        <div className="rounded-[18px] border border-white/8 bg-black/16 px-3.5 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/30">
            {labels.dashboard.cards.stadium}
          </p>
          <p className="mt-2 text-sm font-medium text-white">
            {team.stadium ?? labels.common.toBeDefined}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-white/46">
        {team.standingSummary ? (
          <span className="rounded-full border border-emerald-400/18 bg-emerald-400/[0.08] px-2.5 py-1 text-[11px] font-semibold text-[var(--brand-green)]">
            #{team.standingSummary.position} · {team.standingSummary.points} {labels.common.pointsShort}
          </span>
        ) : null}
        {team.leagueName ? (
          <span className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1">
            {team.leagueName}
          </span>
        ) : null}
      </div>

      <div className="mt-4">
        <TeamFormStrip form={team.form} compact />
      </div>
    </Link>
  );
}

function CompetitionSummaryCard({
  competition,
  matches,
}: {
  competition: Competition;
  matches: Match[];
}) {
  const { labels } = useLocale();
  const liveCount = matches.filter((match) => match.isLive).length;
  const scheduledCount = matches.filter((match) => match.status === "NS").length;
  const nextMatch = [...matches]
    .filter((match) => match.status === "NS")
    .sort(
      (left, right) =>
        new Date(left.startTime).getTime() - new Date(right.startTime).getTime(),
    )[0];

  return (
    <Link
      href={competitionHref(competition)}
      className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4 transition-all hover:border-white/14 hover:bg-white/[0.05]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/30">
            {labels.dashboard.cards.followedCompetition}
          </p>
          <h3 className="mt-2 font-display text-[1.2rem] font-semibold text-white">
            {competition.shortName}
          </h3>
          <p className="mt-1 text-sm text-white/46">{competition.country}</p>
        </div>
        <div className="rounded-full border border-white/8 bg-black/16 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/38">
          {competition.code}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span className="rounded-full border border-emerald-400/18 bg-emerald-400/[0.08] px-2.5 py-1 text-[var(--brand-green)]">
          {liveCount} {labels.home.live}
        </span>
        <span className="rounded-full border border-white/8 bg-black/16 px-2.5 py-1 text-white/42">
          {scheduledCount} {labels.home.scheduled}
        </span>
        <span className="rounded-full border border-white/8 bg-black/16 px-2.5 py-1 text-white/42">
          {matches.length} {labels.common.games}
        </span>
      </div>

      <div className="mt-4 rounded-[18px] border border-white/8 bg-black/16 px-3.5 py-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/30">
          {labels.dashboard.cards.nextKickoff}
        </p>
        <p className="mt-2 text-sm font-medium text-white">
          {nextMatch
            ? `${formatKickoffTime(nextMatch.startTime)} · ${nextMatch.homeTeam.shortName} vs ${nextMatch.awayTeam.shortName}`
            : labels.dashboard.cards.noScheduled}
        </p>
      </div>
    </Link>
  );
}

export function DashboardPage({ renderDate }: { renderDate: string }) {
  const { labels } = useLocale();
  const homeDate = renderDate.slice(0, 10);
  const favoriteCompetitionIds = useUiStore((state) => state.favoriteCompetitionIds);
  const favoriteTeamIds = useUiStore((state) => state.favoriteTeamIds);
  const homeQuery = useHomeFeed(homeDate);

  const favoriteTeamQueries = useQueries({
    queries: favoriteTeamIds.map((identifier) => footballQueries.team(identifier)),
  });
  const favoriteCompetitionQueries = useQueries({
    queries: favoriteCompetitionIds.map((identifier) =>
      footballQueries.competition(identifier),
    ),
  });

  if (homeQuery.isLoading) {
    return (
      <PageContainer className="pt-8">
        <LoadingSkeleton />
      </PageContainer>
    );
  }

  if (homeQuery.isError || !homeQuery.data?.data) {
    return (
      <PageContainer className="pt-8">
        <ErrorState onRetry={() => void homeQuery.refetch()} />
      </PageContainer>
    );
  }

  const home = homeQuery.data.data;
  const allMatches = uniqueMatches([
    ...home.liveMatches,
    ...home.todayMatches,
    ...home.tomorrowMatches,
  ]);

  const fallbackTeamMap = new Map<string, Team>();
  allMatches.forEach((match) => {
    fallbackTeamMap.set(match.homeTeam.id, match.homeTeam);
    fallbackTeamMap.set(match.awayTeam.id, match.awayTeam);
  });
  home.standingsPreview?.rows.forEach((row) => {
    fallbackTeamMap.set(row.team.id, row.team);
  });

  const favoriteTeams = favoriteTeamIds
    .map((id, index) => favoriteTeamQueries[index]?.data?.data ?? fallbackTeamMap.get(id))
    .filter(Boolean) as Team[];

  const fallbackCompetitionMap = new Map(
    home.popularCompetitions.map((competition) => [competition.id, competition]),
  );

  const favoriteCompetitions = favoriteCompetitionIds
    .map(
      (id, index) =>
        favoriteCompetitionQueries[index]?.data?.data ?? fallbackCompetitionMap.get(id),
    )
    .filter(Boolean) as Competition[];

  const favoriteMatches = allMatches.filter(
    (match) =>
      favoriteCompetitionIds.includes(match.competition.id) ||
      favoriteTeamIds.includes(match.homeTeam.id) ||
      favoriteTeamIds.includes(match.awayTeam.id),
  );
  const liveFavoriteMatches = favoriteMatches.filter((match) => match.isLive);
  const upcomingFavoriteMatches = [...favoriteMatches]
    .filter((match) => match.status === "NS")
    .sort(
      (left, right) =>
        new Date(left.startTime).getTime() - new Date(right.startTime).getTime(),
    );
  const nextFavoriteMatch = upcomingFavoriteMatches[0] ?? null;
  const favoriteCompetitionsSummary = favoriteCompetitions.map((competition) => ({
    competition,
    matches: favoriteMatches.filter(
      (match) => match.competition.id === competition.id,
    ),
  }));
  const favoriteTeamsPending =
    favoriteTeamQueries.some((query) => query.isLoading) && favoriteTeams.length === 0;
  const favoriteCompetitionsPending =
    favoriteCompetitionQueries.some((query) => query.isLoading) &&
    favoriteCompetitions.length === 0;
  const favoriteCompletedCount = favoriteMatches.filter((match) => match.status === "FT").length;

  return (
    <PageContainer className="space-y-6 pt-8">
      <Card className="rounded-[34px] border-[rgba(25,242,138,0.12)] bg-[radial-gradient(circle_at_top_left,rgba(25,242,138,0.12),transparent_28%),linear-gradient(180deg,rgba(11,22,35,0.98),rgba(7,17,26,0.95))]">
        <CardContent className="space-y-6 p-6 sm:p-7">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
                <LayoutDashboard className="size-4 text-[var(--accent)]" />
                {labels.dashboard.label}
              </div>
              <h1 className="mt-5 font-display text-4xl font-semibold text-white sm:text-5xl">
                {labels.dashboard.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/54">
                {labels.dashboard.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]">
                <span className="rounded-full border border-emerald-400/18 bg-emerald-400/[0.08] px-3 py-1.5 text-[var(--brand-green)]">
                  {liveFavoriteMatches.length} {labels.dashboard.livePriority}
                </span>
                <span className="rounded-full border border-white/8 bg-black/16 px-3 py-1.5 text-white/42">
                  {upcomingFavoriteMatches.length} {labels.dashboard.upcoming}
                </span>
                <span className="rounded-full border border-white/8 bg-black/16 px-3 py-1.5 text-white/42">
                  {favoriteCompletedCount} {labels.dashboard.completed}
                </span>
                <span className="rounded-full border border-white/8 bg-black/16 px-3 py-1.5 text-white/42">
                  {labels.dashboard.source} {home.dataSource}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/?view=favorites"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#12e07b]"
                >
                  <Star className="size-4" />
                  {labels.dashboard.openFavoritesFeed}
                </Link>
                <Link
                  href="/search"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-semibold text-white/72 transition-colors hover:bg-white/8 hover:text-white"
                >
                  <Bookmark className="size-4" />
                  {labels.dashboard.manageInterests}
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <StatCard
                label={labels.dashboard.stats.savedTeams}
                value={String(favoriteTeamIds.length)}
                helper={labels.dashboard.stats.savedTeamsHelper}
              />
              <StatCard
                label={labels.dashboard.stats.followedCompetitions}
                value={String(favoriteCompetitionIds.length)}
                helper={labels.dashboard.stats.followedCompetitionsHelper}
              />
              <StatCard
                label={labels.dashboard.stats.liveRadar}
                value={String(liveFavoriteMatches.length)}
                helper={labels.dashboard.stats.liveRadarHelper}
              />
              <StatCard
                label={labels.dashboard.stats.nextKickoff}
                value={nextFavoriteMatch ? formatKickoffTime(nextFavoriteMatch.startTime) : "--"}
                helper={
                  nextFavoriteMatch
                    ? `${nextFavoriteMatch.homeTeam.shortName} vs ${nextFavoriteMatch.awayTeam.shortName}`
                    : labels.dashboard.stats.noKickoff
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <Card>
            <CardContent className="space-y-5">
              <SectionHeader
                title={labels.dashboard.sections.favoritesRadar}
                description={labels.dashboard.sections.favoritesRadarDescription}
                action={{
                  label: labels.dashboard.sections.openFeed,
                  href: "/?view=favorites",
                }}
              />

              {favoriteMatches.length ? (
                <div className="space-y-5">
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/34">
                      <Radio className="size-3.5 text-[var(--accent)]" />
                      {labels.dashboard.sections.liveNow}
                    </div>
                    {liveFavoriteMatches.length ? (
                      <div className="space-y-2">
                        {liveFavoriteMatches.slice(0, 3).map((match) => (
                          <MatchRowCompact key={match.id} match={match} />
                        ))}
                      </div>
                    ) : (
                      <EmptyState
                        title={labels.dashboard.empty.noLive}
                        description={labels.dashboard.empty.noLiveDescription}
                      />
                    )}
                  </div>

                  <div>
                    <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/34">
                      <CalendarClock className="size-3.5 text-[var(--accent)]" />
                      {labels.dashboard.sections.upcomingGames}
                    </div>
                    {upcomingFavoriteMatches.length ? (
                      <div className="space-y-2">
                        {upcomingFavoriteMatches.slice(0, 4).map((match) => (
                          <MatchRowCompact key={match.id} match={match} />
                        ))}
                      </div>
                    ) : (
                      <EmptyState
                        title={labels.dashboard.empty.noUpcoming}
                        description={labels.dashboard.empty.noUpcomingDescription}
                      />
                    )}
                  </div>
                </div>
              ) : (
                <EmptyState
                  title={labels.dashboard.empty.noRelevant}
                  description={labels.dashboard.empty.noRelevantDescription}
                />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-5">
              <SectionHeader
                title={labels.dashboard.sections.savedTeams}
                description={labels.dashboard.sections.savedTeamsDescription}
              />

              {favoriteTeamsPending ? (
                <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: favoriteTeamIds.length || 3 }).map((_, index) => (
                    <div
                      key={index}
                      className="h-[228px] rounded-[24px] border border-white/8 bg-white/[0.03]"
                    />
                  ))}
                </div>
              ) : favoriteTeams.length ? (
                <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
                  {favoriteTeams.map((team) => (
                    <FavoriteTeamCard key={team.id} team={team} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title={labels.dashboard.empty.noTeams}
                  description={labels.dashboard.empty.noTeamsDescription}
                />
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="space-y-5">
              <SectionHeader
                title={labels.dashboard.sections.shortcuts}
                description={labels.dashboard.sections.shortcutsDescription}
              />

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                <QuickActionCard
                  href="/?view=live"
                  icon={Zap}
                  title={labels.dashboard.actions.liveNow}
                  description={labels.dashboard.actions.liveNowDescription}
                />
                <QuickActionCard
                  href="/search"
                  icon={Bookmark}
                  title={labels.dashboard.actions.manageFavorites}
                  description={labels.dashboard.actions.manageFavoritesDescription}
                />
                <QuickActionCard
                  href="/search?q=liga"
                  icon={Trophy}
                  title={labels.dashboard.actions.exploreCompetitions}
                  description={labels.dashboard.actions.exploreCompetitionsDescription}
                />
                <QuickActionCard
                  href="/search"
                  icon={BellRing}
                  title={labels.dashboard.actions.alerts}
                  description={labels.dashboard.actions.alertsDescription}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-5">
              <SectionHeader
                title={labels.dashboard.sections.followedCompetitions}
                description={labels.dashboard.sections.followedCompetitionsDescription}
              />

              {favoriteCompetitionsPending ? (
                <div className="space-y-4">
                  {Array.from({ length: favoriteCompetitionIds.length || 3 }).map((_, index) => (
                    <div
                      key={index}
                      className="h-[156px] rounded-[22px] border border-white/8 bg-white/[0.03]"
                    />
                  ))}
                </div>
              ) : favoriteCompetitionsSummary.length ? (
                <div className="space-y-4">
                  {favoriteCompetitionsSummary.map(({ competition, matches }) => (
                    <CompetitionSummaryCard
                      key={competition.id}
                      competition={competition}
                      matches={matches}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title={labels.dashboard.empty.noCompetitions}
                  description={labels.dashboard.empty.noCompetitionsDescription}
                />
              )}
            </CardContent>
          </Card>

          <MiniStandingsCard table={home.standingsPreview} />

          <Card>
            <CardContent className="space-y-4">
              <SectionHeader
                title={labels.dashboard.sections.nextIteration}
                description={labels.dashboard.sections.nextIterationDescription}
              />
              {[
                {
                  icon: ShieldCheck,
                  title: labels.dashboard.nextIteration.persistentProfile,
                  text: labels.dashboard.nextIteration.persistentProfileDescription,
                },
                {
                  icon: BellRing,
                  title: labels.dashboard.nextIteration.realAlerts,
                  text: labels.dashboard.nextIteration.realAlertsDescription,
                },
                {
                  icon: LayoutDashboard,
                  title: labels.dashboard.nextIteration.configurableWidgets,
                  text: labels.dashboard.nextIteration.configurableWidgetsDescription,
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4"
                >
                  <item.icon className="size-5 text-[var(--accent)]" />
                  <p className="mt-4 text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/48">{item.text}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
}
