"use client";

import { LayoutTemplate, Radar, ScrollText, Sparkles, Timer } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { PageContainer } from "@/components/shared/page-container";
import { SectionHeader } from "@/components/shared/section-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCompetitionStandings } from "@/features/football/hooks/use-competition";
import {
  useMatchDetails,
  useMatchLineups,
} from "@/features/football/hooks/use-match-details";
import { EventsTimeline } from "@/features/football/components/events-timeline";
import { FeaturedMatchHero } from "@/features/football/components/featured-match-hero";
import { StandingsTable } from "@/features/football/components/standings-table";
import { StatsGrid } from "@/features/football/components/stats-grid";
import { formatLongDate } from "@/features/football/utils/dates";
import { getMatchStatusLabel } from "@/features/football/utils/match-status";

export function MatchDetailsPage({ matchId }: { matchId: string }) {
  const { data, isLoading, isError, refetch } = useMatchDetails(matchId);
  const lineupsQuery = useMatchLineups(matchId);
  const match = data?.data ?? null;
  const standingsQuery = useCompetitionStandings(match?.competition.slug ?? "");

  if (isLoading) {
    return (
      <PageContainer className="pt-8">
        <LoadingSkeleton />
      </PageContainer>
    );
  }

  if (isError) {
    return (
      <PageContainer className="pt-8">
        <ErrorState onRetry={() => void refetch()} />
      </PageContainer>
    );
  }

  if (!match) {
    return (
      <PageContainer className="pt-8">
        <EmptyState
          title="Jogo não encontrado"
          description="A partida pedida não existe neste dataset ou a API ainda não a devolveu."
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer className="space-y-6 pt-8">
      <FeaturedMatchHero match={match} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Visão geral</TabsTrigger>
              <TabsTrigger value="stats">Estatísticas</TabsTrigger>
              <TabsTrigger value="events">Eventos</TabsTrigger>
              <TabsTrigger value="lineups">Alinhamentos</TabsTrigger>
              <TabsTrigger value="standings">Classificação</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Estado" value={getMatchStatusLabel(match)} />
                <StatCard
                  label="Competição"
                  value={match.competition.shortName}
                  helper={match.round}
                />
                <StatCard label="Data" value={formatLongDate(match.startTime)} />
                <StatCard label="Estádio" value={match.venue ?? "Por confirmar"} />
              </div>
              <Card>
                <CardContent className="space-y-4">
                  <SectionHeader
                    title="Snapshot do jogo"
                    description="Bloco pronto para receber contexto extra, momentum e indicadores em tempo real."
                  />
                  <StatsGrid stats={match.stats.slice(0, 4)} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="stats">
              <Card>
                <CardContent className="space-y-4">
                  <SectionHeader
                    title="Estatísticas do encontro"
                    description="Distribuição, pressão ofensiva e métricas agregadas."
                  />
                  <StatsGrid stats={match.stats} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="events">
              <Card>
                <CardContent className="space-y-4">
                  <SectionHeader
                    title="Timeline de eventos"
                    description="Golos, cartões, substituições e marcos principais."
                  />
                  <EventsTimeline events={match.events} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="lineups">
              <Card>
                <CardContent className="space-y-4">
                  <SectionHeader
                    title="Alinhamentos"
                    description="Onzes e banco básico devolvidos pelo provider ativo."
                  />
                  {lineupsQuery.isLoading ? (
                    <div className="grid gap-4 md:grid-cols-2">
                      {Array.from({ length: 2 }).map((_, index) => (
                        <div
                          key={index}
                          className="h-72 animate-pulse rounded-[24px] bg-white/[0.04]"
                        />
                      ))}
                    </div>
                  ) : lineupsQuery.data?.data ? (
                    <div className="grid gap-4 md:grid-cols-2">
                      {[
                        {
                          title: match.homeTeam.name,
                          players: lineupsQuery.data.data.home,
                        },
                        {
                          title: match.awayTeam.name,
                          players: lineupsQuery.data.data.away,
                        },
                      ].map((group) => (
                        <div
                          key={group.title}
                          className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4"
                        >
                          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/42">
                            {group.title}
                          </p>
                          <div className="mt-4 space-y-2">
                            {group.players.slice(0, 11).map((player) => (
                              <div
                                key={player.id}
                                className="flex items-center justify-between gap-3 rounded-[16px] px-3 py-2.5 transition-colors hover:bg-white/[0.03]"
                              >
                                <div>
                                  <p className="text-sm font-medium text-white">
                                    {player.playerName}
                                  </p>
                                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-white/34">
                                    {player.position ?? "Posição por definir"}
                                  </p>
                                </div>
                                <span className="text-sm font-semibold text-white/40">
                                  {player.squadNumber ?? "--"}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      title="Sem alinhamentos disponíveis"
                      description="A API ainda não devolveu onzes para este jogo."
                    />
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="standings">
              <Card>
                <CardContent className="space-y-4">
                  <SectionHeader
                    title="Impacto na classificação"
                    description="Tabela da competição associada ao jogo."
                  />
                  <StandingsTable table={standingsQuery.data?.data.at(0) ?? null} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <aside className="space-y-6">
          <Card>
            <CardContent className="space-y-4">
              <SectionHeader
                title="Preparado para IA"
                description="Reservas da interface para features premium futuras."
              />
              {[
                {
                  icon: Sparkles,
                  title: "Insights automáticos",
                  text: "Resumo de tendências, pressão ofensiva e momentos-chave em linguagem natural.",
                },
                {
                  icon: Radar,
                  title: "Odds & probabilidade",
                  text: "Área pronta para mercado, probabilidade implícita e alertas.",
                },
                {
                  icon: LayoutTemplate,
                  title: "Widgets modulares",
                  text: "Cada bloco desta página pode ser ligado a providers independentes.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4"
                >
                  <item.icon className="size-5 text-[var(--accent)]" />
                  <p className="mt-4 text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/48">{item.text}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4">
              <SectionHeader
                title="Relógio de jogo"
                description="Elementos auxiliares para UX em tempo real."
              />
              <div className="rounded-[28px] border border-white/8 bg-white/[0.03] p-5 text-center">
                <Timer className="mx-auto size-6 text-[var(--accent)]" />
                <p className="mt-4 font-display text-4xl font-semibold text-white">
                  {match.minute ? `${match.minute}'` : "--"}
                </p>
                <p className="mt-2 text-sm text-white/48">
                  Sincronizado com o estado do provider ativo.
                </p>
              </div>
              <div className="rounded-[28px] border border-white/8 bg-white/[0.03] p-5">
                <ScrollText className="size-5 text-[var(--accent)]" />
                <p className="mt-4 text-sm font-semibold text-white">Fallback e resiliência</p>
                <p className="mt-2 text-sm leading-6 text-white/48">
                  Se a API real falhar, o serviço troca automaticamente para dados mockados coerentes no desenvolvimento.
                </p>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </PageContainer>
  );
}
