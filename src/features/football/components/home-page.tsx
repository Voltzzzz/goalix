"use client";

import { BarChart3, Clock3, Star } from "lucide-react";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { PageContainer } from "@/components/shared/page-container";
import { TeamFormStrip } from "@/components/shared/team-form-strip";
import { useHomeFeed } from "@/features/football/hooks/use-home-feed";
import { CompetitionSidebar } from "@/features/football/components/competition-sidebar";
import { HomeFeaturedSpotlight } from "@/features/football/components/home-featured-spotlight";
import { LiveSpotlightSection } from "@/features/football/components/live-spotlight-section";
import { MatchGroup } from "@/features/football/components/match-group";
import { MiniStandingsCard } from "@/features/football/components/mini-standings-card";
import { ScoresToolbar } from "@/features/football/components/scores-toolbar";
import { TopMatchesCard } from "@/features/football/components/top-matches-card";
import type { HomeFeedTab } from "@/features/football/types/domain";
import { useUiStore } from "@/store/ui-store";

const validViews: HomeFeedTab[] = ["live", "today", "tomorrow", "favorites"];

export function HomePageView({ renderDate }: { renderDate: string }) {
  const homeDate = renderDate.slice(0, 10);
  const searchParams = useSearchParams();
  const activeHomeTab = useUiStore((state) => state.activeHomeTab);
  const setActiveHomeTab = useUiStore((state) => state.setActiveHomeTab);
  const selectedCompetitionCodes = useUiStore(
    (state) => state.selectedCompetitionCodes,
  );
  const toggleCompetitionCode = useUiStore(
    (state) => state.toggleCompetitionCode,
  );
  const clearCompetitionCodes = useUiStore((state) => state.clearCompetitionCodes);
  const favoriteCompetitionCodes = useUiStore(
    (state) => state.favoriteCompetitionCodes,
  );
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
  const tabMatches = {
    live: home.liveMatches,
    today: home.todayMatches,
    tomorrow: home.tomorrowMatches,
    favorites: [...home.liveMatches, ...home.todayMatches, ...home.tomorrowMatches].filter(
      (match, index, allMatches) =>
        allMatches.findIndex((candidate) => candidate.id === match.id) === index &&
        (favoriteCompetitionCodes.includes(match.competition.code) ||
          favoriteTeamIds.includes(match.homeTeam.id) ||
          favoriteTeamIds.includes(match.awayTeam.id)),
    ),
  };

  const baseMatches = tabMatches[activeHomeTab];
  const filteredMatches = selectedCompetitionCodes.length
    ? baseMatches.filter((match) =>
        selectedCompetitionCodes.includes(match.competition.code),
      )
    : baseMatches;

  const availableCompetitions = Array.from(
    new Map(
      (baseMatches.length ? baseMatches : home.todayMatches).map((match) => [
        match.competition.code,
        match.competition,
      ]),
    ).values(),
  );

  const groupedMatches = availableCompetitions
    .map((competition) => ({
      competition,
      matches: filteredMatches.filter(
        (match) => match.competition.code === competition.code,
      ),
    }))
    .filter((group) => group.matches.length > 0);

  const competitionSidebarItems = availableCompetitions.map((competition) => {
    const matchesForCompetition = baseMatches.filter(
      (match) => match.competition.code === competition.code,
    );

    return {
      competition,
      totalMatches: matchesForCompetition.length,
      liveMatches: matchesForCompetition.filter((match) => match.isLive).length,
    };
  });

  const heroMainMatch = home.liveMatches[0] ?? home.featuredMatches[0] ?? null;
  const spotlightPool =
    activeHomeTab === "live"
      ? home.liveMatches.filter((match) => match.id !== heroMainMatch?.id)
      : home.featuredMatches.filter((match) => match.id !== heroMainMatch?.id);
  const spotlightMatches =
    spotlightPool.slice(0, 2).length > 0
      ? spotlightPool.slice(0, 2)
      : home.featuredMatches.slice(0, 2);
  const heroQuickMatches = [
    ...home.liveMatches.filter((match) => match.id !== heroMainMatch?.id),
    ...home.featuredMatches.filter((match) => match.id !== heroMainMatch?.id),
  ].filter(
    (match, index, allMatches) =>
      allMatches.findIndex((candidate) => candidate.id === match.id) === index,
  );
  const liveVisibleCount = filteredMatches.filter((match) => match.isLive).length;
  const scheduledVisibleCount = filteredMatches.filter((match) => match.status === "NS").length;
  const completedVisibleCount = filteredMatches.filter((match) => match.status === "FT").length;

  return (
    <PageContainer className="space-y-6 pt-5 sm:space-y-7 sm:pt-6">
      <HomeFeaturedSpotlight
        mainMatch={heroMainMatch}
        quickMatches={heroQuickMatches}
        liveCount={home.liveMatches.length}
        todayCount={home.todayMatches.length}
        competitionsCount={availableCompetitions.length}
      />

      <ScoresToolbar
        activeTab={activeHomeTab}
        onTabChange={setActiveHomeTab}
        competitions={availableCompetitions}
        selectedCompetitionCodes={selectedCompetitionCodes}
        onToggleCompetition={toggleCompetitionCode}
        onClearCompetitions={clearCompetitionCodes}
        matchesCount={filteredMatches.length}
        liveCount={home.liveMatches.length}
        todayCount={home.todayMatches.length}
        renderDate={renderDate}
      />

      <div className="grid gap-6 xl:grid-cols-[248px_minmax(0,1.78fr)_304px] 2xl:grid-cols-[262px_minmax(0,1.82fr)_316px]">
        <CompetitionSidebar
          items={competitionSidebarItems}
          selectedCompetitionCodes={selectedCompetitionCodes}
          onToggleCompetition={toggleCompetitionCode}
          onClearCompetitions={clearCompetitionCodes}
        />

        <section className="space-y-6">
          <LiveSpotlightSection
            matches={spotlightMatches}
            title={
              activeHomeTab === "live" ? "Ao vivo em destaque" : "Partidas em foco"
            }
            description={
              activeHomeTab === "live"
                ? "Jogos que estão a marcar o ritmo do momento, com score dominante e leitura imediata."
                : "Um destaque intermédio para puxar a atenção antes do feed compacto por competição."
            }
          />

          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/6 pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/34">
                Feed principal
              </p>
              <h2 className="mt-2 font-display text-[1.45rem] font-semibold text-white">
                Jogos por competição
              </h2>
            </div>
            <p className="text-sm text-white/46">
              {groupedMatches.length} ligas · {liveVisibleCount} live · {scheduledVisibleCount} agendados
              · {completedVisibleCount} terminados
            </p>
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
                  ? "Sem jogos favoritos"
                  : "Sem jogos para este filtro"
              }
              description={
                activeHomeTab === "favorites"
                  ? "Os favoritos usam equipas e ligas guardadas no estado global. Ajusta os filtros ou muda de vista."
                  : "Tenta limpar as competições selecionadas ou trocar para Hoje/Amanhã."
              }
            />
          )}
        </section>

        <aside className="space-y-5">
          <TopMatchesCard matches={home.featuredMatches.slice(0, 4)} />
          <MiniStandingsCard table={home.standingsPreview} />

          <div className="rounded-[24px] border border-white/6 bg-[#0B1623] p-5 shadow-[0_14px_28px_rgba(0,0,0,0.14)]">
            <div className="flex items-end justify-between gap-3 border-b border-white/6 pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/32">
                  Forma
                </p>
                <h3 className="mt-2 font-display text-[1.15rem] font-semibold text-white">
                  Equipas em destaque
                </h3>
              </div>
              <BarChart3 className="size-4 text-[var(--accent)]" />
            </div>

            <div className="mt-4 space-y-2">
              {home.standingsPreview?.rows.slice(0, 4).map((row) => (
                <div
                  key={row.team.id}
                  className="rounded-[16px] px-3 py-3 transition-colors hover:bg-white/[0.02]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{row.team.shortName}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/34">
                        #{row.position} • {row.points} pts
                      </p>
                    </div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/34">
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

          <div className="rounded-[24px] border border-white/6 bg-[#0B1623] p-5 shadow-[0_14px_28px_rgba(0,0,0,0.14)]">
            <div className="flex items-center gap-2">
              {activeHomeTab === "favorites" ? (
                <Star className="size-4 text-[var(--accent)]" />
              ) : (
                <Clock3 className="size-4 text-[var(--accent)]" />
              )}
              <p className="text-sm font-semibold text-white">
                {activeHomeTab === "favorites" ? "Pulse dos favoritos" : "Pulse do dia"}
              </p>
            </div>

            <p className="mt-4 text-sm leading-6 text-white/46">
              O feed combina destaque visual no topo com densidade controlada abaixo, para ler
              muitos jogos sem perder contexto competitivo.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/46">
              <span>{home.liveMatches.length} live</span>
              <span>{home.todayMatches.length} hoje</span>
              <span>{filteredMatches.length} no feed</span>
            </div>
          </div>
        </aside>
      </div>
    </PageContainer>
  );
}
