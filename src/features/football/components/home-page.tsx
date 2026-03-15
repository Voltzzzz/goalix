"use client";

import Link from "next/link";
import { BarChart3, Clock3, Star } from "lucide-react";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

import { useLocale } from "@/components/providers/locale-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { PageContainer } from "@/components/shared/page-container";
import { TeamFormStrip } from "@/components/shared/team-form-strip";
import { CompetitionSidebar } from "@/features/football/components/competition-sidebar";
import { HomeFeaturedSpotlight } from "@/features/football/components/home-featured-spotlight";
import { LiveSpotlightSection } from "@/features/football/components/live-spotlight-section";
import { MatchGroup } from "@/features/football/components/match-group";
import { MiniStandingsCard } from "@/features/football/components/mini-standings-card";
import { ScoresToolbar } from "@/features/football/components/scores-toolbar";
import { TopMatchesCard } from "@/features/football/components/top-matches-card";
import { useHomeFeed } from "@/features/football/hooks/use-home-feed";
import type { HomeFeedTab, Match } from "@/features/football/types/domain";
import { useUiStore } from "@/store/ui-store";

const validViews: HomeFeedTab[] = ["live", "today", "tomorrow", "favorites"];

function uniqueMatches(matches: Match[]) {
  return matches.filter(
    (match, index, collection) =>
      collection.findIndex((candidate) => candidate.id === match.id) === index,
  );
}

function selectPrimaryMatch(
  matches: Match[],
  groupedMatches: Array<{ matches: Match[] }>,
  fallbackMatches: Match[],
) {
  return (
    matches.find((match) => match.isLive) ??
    groupedMatches[0]?.matches[0] ??
    fallbackMatches[0] ??
    null
  );
}

export function HomePageView({ renderDate }: { renderDate: string }) {
  const { labels } = useLocale();
  const homeDate = renderDate.slice(0, 10);
  const searchParams = useSearchParams();
  const activeHomeTab = useUiStore((state) => state.activeHomeTab);
  const setActiveHomeTab = useUiStore((state) => state.setActiveHomeTab);
  const selectedCompetitionIds = useUiStore((state) => state.selectedCompetitionIds);
  const toggleCompetitionId = useUiStore((state) => state.toggleCompetitionId);
  const clearCompetitionIds = useUiStore((state) => state.clearCompetitionIds);
  const favoriteCompetitionIds = useUiStore((state) => state.favoriteCompetitionIds);
  const favoriteTeamIds = useUiStore((state) => state.favoriteTeamIds);
  const { data, isLoading, isError, refetch } = useHomeFeed(homeDate);

  useEffect(() => {
    const view = searchParams.get("view") as HomeFeedTab | null;
    if (view && validViews.includes(view)) {
      setActiveHomeTab(view);
    }
  }, [searchParams, setActiveHomeTab]);

  if (isLoading) {
    return (
      <PageContainer className="pt-8">
        <LoadingSkeleton />
      </PageContainer>
    );
  }

  if (isError || !data) {
    return (
      <PageContainer className="pt-8">
        <ErrorState onRetry={() => void refetch()} />
      </PageContainer>
    );
  }

  const home = data.data;
  const configuredCompetitions = home.popularCompetitions;
  const configuredCompetitionIds = configuredCompetitions.map(
    (competition) => competition.id,
  );
  const hasAnyMatches =
    home.liveMatches.length > 0 ||
    home.todayMatches.length > 0 ||
    home.tomorrowMatches.length > 0 ||
    home.featuredMatches.length > 0;

  if (!hasAnyMatches) {
    return (
      <PageContainer className="pt-8">
        <EmptyState
          title={labels.home.noMatchesTitle}
          description={labels.home.noMatchesDescription}
        />
      </PageContainer>
    );
  }

  const tabMatches = {
    live: home.liveMatches,
    today: home.todayMatches,
    tomorrow: home.tomorrowMatches,
    favorites: [...home.liveMatches, ...home.todayMatches, ...home.tomorrowMatches].filter(
      (match, index, allMatches) =>
        allMatches.findIndex((candidate) => candidate.id === match.id) === index &&
        (favoriteCompetitionIds.includes(match.competition.id) ||
          favoriteTeamIds.includes(match.homeTeam.id) ||
          favoriteTeamIds.includes(match.awayTeam.id)),
    ),
  };

  const baseMatches = tabMatches[activeHomeTab].filter((match) =>
    configuredCompetitionIds.includes(match.competition.id),
  );
  const filteredMatches = selectedCompetitionIds.length
    ? baseMatches.filter((match) => selectedCompetitionIds.includes(match.competition.id))
    : baseMatches;
  const baseGroupedMatches = configuredCompetitions
    .map((competition) => ({
      competition,
      matches: baseMatches.filter((match) => match.competition.id === competition.id),
    }))
    .filter((group) => group.matches.length > 0);
  const groupedMatches = configuredCompetitions
    .map((competition) => ({
      competition,
      matches: filteredMatches.filter((match) => match.competition.id === competition.id),
    }))
    .filter((group) => group.matches.length > 0);

  const competitionSidebarItems = configuredCompetitions.map((competition) => {
    const matchesForCompetition = baseMatches.filter(
      (match) => match.competition.id === competition.id,
    );

    return {
      competition,
      totalMatches: matchesForCompetition.length,
      liveMatches: matchesForCompetition.filter((match) => match.isLive).length,
    };
  });

  const featuredSourceMatches = uniqueMatches([
    ...baseMatches.filter((match) => match.isLive),
    ...baseMatches,
    ...home.featuredMatches,
  ]);
  const heroMainMatch = selectPrimaryMatch(
    featuredSourceMatches,
    baseGroupedMatches,
    home.featuredMatches,
  );
  const spotlightMatches = uniqueMatches([
    ...featuredSourceMatches.filter((match) => match.id !== heroMainMatch?.id),
    ...home.featuredMatches.filter((match) => match.id !== heroMainMatch?.id),
  ]).slice(0, 2);
  const sidebarFeaturedMatches = uniqueMatches([
    ...featuredSourceMatches.filter((match) => match.id !== heroMainMatch?.id),
    ...home.todayMatches.filter((match) => match.id !== heroMainMatch?.id),
    ...home.tomorrowMatches.filter((match) => match.id !== heroMainMatch?.id),
  ]).slice(0, 4);
  const liveVisibleCount = filteredMatches.filter((match) => match.isLive).length;
  const scheduledVisibleCount = filteredMatches.filter((match) => match.status === "NS").length;
  const completedVisibleCount = filteredMatches.filter((match) => match.status === "FT").length;

  return (
    <PageContainer className="space-y-6 pt-4 sm:space-y-7 sm:pt-5">
      <section className="space-y-4">
        <HomeFeaturedSpotlight
          mainMatch={heroMainMatch}
          quickMatches={sidebarFeaturedMatches}
          liveCount={home.liveMatches.length}
          todayCount={home.todayMatches.length}
          competitionsCount={configuredCompetitions.length}
        />

        <div className="rounded-[14px] border border-[rgba(0,230,77,0.18)] bg-[rgba(0,230,77,0.07)] px-4 py-4 shadow-[0_12px_22px_rgba(0,0,0,0.14)] sm:flex sm:items-center sm:justify-between sm:gap-4">
          <div>
            <h3 className="text-sm font-semibold text-white">{labels.home.ctaTitle}</h3>
            <p className="mt-1 text-xs leading-6 text-white/50">{labels.home.ctaDescription}</p>
          </div>
          <Link
            href="/competitions"
            className="mt-3 inline-flex items-center justify-center rounded-[10px] bg-[var(--brand-green)] px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#12e07b] sm:mt-0"
          >
            {labels.home.exploreCompetitions} →
          </Link>
        </div>

        <ScoresToolbar
          activeTab={activeHomeTab}
          onTabChange={setActiveHomeTab}
          competitions={configuredCompetitions}
          selectedCompetitionIds={selectedCompetitionIds}
          onToggleCompetition={toggleCompetitionId}
          onClearCompetitions={clearCompetitionIds}
          matchesCount={filteredMatches.length}
          liveCount={home.liveMatches.length}
          todayCount={home.todayMatches.length}
          renderDate={renderDate}
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[260px_minmax(0,1.78fr)_320px] 2xl:grid-cols-[272px_minmax(0,1.82fr)_328px]">
        <CompetitionSidebar
          items={competitionSidebarItems}
          selectedCompetitionIds={selectedCompetitionIds}
          onToggleCompetition={toggleCompetitionId}
          onClearCompetitions={clearCompetitionIds}
        />

        <section className="space-y-5">
          <LiveSpotlightSection
            matches={spotlightMatches}
            title={
              activeHomeTab === "live"
                ? labels.home.spotlightLiveTitle
                : labels.home.spotlightFocusTitle
            }
            description={
              activeHomeTab === "live"
                ? labels.home.spotlightLiveDescription
                : labels.home.spotlightFocusDescription
            }
          />

          <div className="rounded-[18px] border border-white/7 bg-[#0e1117] px-5 py-5 shadow-[0_14px_28px_rgba(0,0,0,0.18)]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/34">
                  <BarChart3 className="size-3.5 text-[var(--brand-green)]" />
                  {labels.home.feedLabel}
                </div>
                <h2 className="mt-2 font-display text-[1.45rem] font-semibold text-white sm:text-[1.7rem]">
                  {labels.home.feedTitle}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/46">
                  {labels.home.feedDescription}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]">
                <span className="rounded-full border border-white/8 bg-black/16 px-3 py-2 text-white/44">
                  {groupedMatches.length} {labels.home.leagues}
                </span>
                <span className="rounded-full border border-emerald-400/18 bg-emerald-400/[0.08] px-3 py-2 text-[var(--brand-green)]">
                  {liveVisibleCount} {labels.home.live}
                </span>
                <span className="rounded-full border border-white/8 bg-black/16 px-3 py-2 text-white/44">
                  {scheduledVisibleCount} {labels.home.scheduled}
                </span>
                <span className="rounded-full border border-white/8 bg-black/16 px-3 py-2 text-white/44">
                  {completedVisibleCount} {labels.home.finished}
                </span>
              </div>
            </div>
          </div>

          {filteredMatches.length ? (
            <div className="space-y-4">
              {groupedMatches.map((group) => (
                <MatchGroup
                  key={group.competition.id}
                  competition={group.competition}
                  matches={group.matches}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title={
                activeHomeTab === "favorites"
                  ? labels.home.empty.favoritesTitle
                  : labels.home.empty.filterTitle
              }
              description={
                activeHomeTab === "favorites"
                  ? labels.home.empty.favoritesDescription
                  : labels.home.empty.filterDescription
              }
            />
          )}
        </section>

        <aside className="space-y-5">
          <TopMatchesCard matches={sidebarFeaturedMatches} />
          <MiniStandingsCard table={home.standingsPreview} />

          <div className="rounded-[18px] border border-white/7 bg-[#0e1117] p-5 shadow-[0_14px_28px_rgba(0,0,0,0.18)]">
            <div className="flex items-end justify-between gap-3 border-b border-white/6 pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/32">
                  {labels.home.featuredTeamsLabel}
                </p>
                <h3 className="mt-2 font-display text-[1.15rem] font-semibold text-white">
                  {labels.home.featuredTeamsTitle}
                </h3>
              </div>
              <BarChart3 className="size-4 text-[var(--brand-green)]" />
            </div>

            <div className="mt-4 space-y-2">
              {home.standingsPreview?.rows.slice(0, 4).map((row) => (
                <div
                  key={row.team.id}
                  className="rounded-[18px] border border-transparent px-3 py-3 transition-colors hover:border-white/8 hover:bg-white/[0.03]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{row.team.shortName}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/34">
                        #{row.position} • {row.points} {labels.common.pointsShort}
                      </p>
                    </div>
                    <div className="rounded-full border border-white/8 bg-black/16 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                      {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                    </div>
                  </div>
                  <div className="mt-3.5">
                    <TeamFormStrip
                      form={{
                        results: row.form,
                        streakLabel: `${row.goalsFor}:${row.goalsAgainst}`,
                      }}
                      compact
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[18px] border border-white/7 bg-[#0e1117] p-5 shadow-[0_14px_28px_rgba(0,0,0,0.18)]">
            <div className="flex items-center gap-2">
              {activeHomeTab === "favorites" ? (
                <Star className="size-4 text-[var(--accent)]" />
              ) : (
                <Clock3 className="size-4 text-[var(--brand-green)]" />
              )}
              <p className="text-sm font-semibold text-white">
                {activeHomeTab === "favorites"
                  ? labels.home.favoritesPulse
                  : labels.home.dayPulse}
              </p>
            </div>

            <p className="mt-4 text-sm leading-6 text-white/50">{labels.home.pulseText}</p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/46">
              <span>{home.liveMatches.length} {labels.home.live}</span>
              <span>{home.todayMatches.length} {labels.date.today.toLowerCase()}</span>
              <span>{filteredMatches.length} {labels.home.inFeed}</span>
            </div>
          </div>
        </aside>
      </div>
    </PageContainer>
  );
}
