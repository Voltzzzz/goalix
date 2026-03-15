"use client";

import { CalendarDays, Layers3, Trophy } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { PageContainer } from "@/components/shared/page-container";
import { SectionHeader } from "@/components/shared/section-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent } from "@/components/ui/card";
import {
  useCompetition,
  useCompetitionMatches,
  useCompetitionStandings,
} from "@/features/football/hooks/use-competition";
import { MatchList } from "@/features/football/components/match-list";
import { StandingsTable } from "@/features/football/components/standings-table";

export function CompetitionPage({ competitionSlug }: { competitionSlug: string }) {
  const competitionQuery = useCompetition(competitionSlug);
  const standingsQuery = useCompetitionStandings(competitionSlug);
  const upcomingMatchesQuery = useCompetitionMatches(competitionSlug, "upcoming");
  const recentMatchesQuery = useCompetitionMatches(competitionSlug, "recent");

  if (
    competitionQuery.isLoading ||
    standingsQuery.isLoading ||
    upcomingMatchesQuery.isLoading ||
    recentMatchesQuery.isLoading
  ) {
    return (
      <PageContainer className="pt-8">
        <LoadingSkeleton />
      </PageContainer>
    );
  }

  if (competitionQuery.isError || !competitionQuery.data?.data) {
    return (
      <PageContainer className="pt-8">
        <ErrorState onRetry={() => void competitionQuery.refetch()} />
      </PageContainer>
    );
  }

  const competition = competitionQuery.data.data;
  const table = standingsQuery.data?.data.at(0) ?? null;
  const upcomingMatches = upcomingMatchesQuery.data?.data ?? [];
  const recentMatches = recentMatchesQuery.data?.data ?? [];

  return (
    <PageContainer className="space-y-6 pt-8">
      <Card className="rounded-[34px]">
        <CardContent className="space-y-6 p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/48">
              Competição
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">
                {competition.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/54">
                Hub completo da competição com classificação, agenda, resultados recentes e base pronta para filtros avançados.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <StatCard label="País" value={competition.country} />
              <StatCard label="Época" value={competition.seasonLabel} />
              <StatCard
                label="Fase"
                value={competition.currentRound ?? "Em curso"}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <Card>
          <CardContent className="space-y-4">
            <SectionHeader
              title="Classificação"
              description="Leitura rápida da tabela principal."
            />
            <StandingsTable table={table} />
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardContent className="space-y-4">
              <SectionHeader
                title="Próximos jogos"
                description="Agenda imediata da competição."
              />
              {upcomingMatches.length ? (
                <MatchList matches={upcomingMatches.slice(0, 4)} variant="row" />
              ) : (
                <EmptyState
                  title="Sem próximos jogos"
                  description="Ainda não existem partidas futuras para esta competição."
                />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4">
              <SectionHeader
                title="Últimos resultados"
                description="Resultados mais recentes para acompanhar forma e contexto."
              />
              {recentMatches.length ? (
                <MatchList matches={recentMatches.slice(0, 4)} variant="row" />
              ) : (
                <EmptyState
                  title="Sem resultados recentes"
                  description="Assim que houver partidas terminadas, esta lista surge aqui."
                />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4">
              <SectionHeader
                title="Estrutura da página"
                description="Pensada para crescer sem acoplar à API bruta."
              />
              {[
                {
                  icon: Trophy,
                  title: "Hero editorial",
                  text: "Cabeçalho forte para destacar marca, país e fase da prova.",
                },
                {
                  icon: Layers3,
                  title: "Módulos desacoplados",
                  text: "Classificação, próximos jogos e resultados vivem em queries independentes.",
                },
                {
                  icon: CalendarDays,
                  title: "Preparada para calendário",
                  text: "Fácil adicionar filtros por jornada, fase e datas mais tarde.",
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
        </div>
      </div>
    </PageContainer>
  );
}
