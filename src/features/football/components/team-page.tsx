"use client";

import { CalendarRange, MapPinned, Shield } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { PageContainer } from "@/components/shared/page-container";
import { SectionHeader } from "@/components/shared/section-header";
import { StatCard } from "@/components/shared/stat-card";
import { TeamFormStrip } from "@/components/shared/team-form-strip";
import { Card, CardContent } from "@/components/ui/card";
import { useCompetitionStandings } from "@/features/football/hooks/use-competition";
import {
  useTeam,
  useTeamLastMatches,
  useTeamNextMatches,
} from "@/features/football/hooks/use-team";
import { MatchList } from "@/features/football/components/match-list";
import { StandingsTable } from "@/features/football/components/standings-table";

export function TeamPage({ teamSlug }: { teamSlug: string }) {
  const teamQuery = useTeam(teamSlug);
  const recentMatchesQuery = useTeamLastMatches(teamSlug);
  const upcomingMatchesQuery = useTeamNextMatches(teamSlug);
  const standingCompetitionCode =
    teamQuery.data?.data?.standingSummary?.competitionCode ?? "";
  const standingsQuery = useCompetitionStandings(standingCompetitionCode);

  if (
    teamQuery.isLoading ||
    recentMatchesQuery.isLoading ||
    upcomingMatchesQuery.isLoading
  ) {
    return (
      <PageContainer className="pt-8">
        <LoadingSkeleton />
      </PageContainer>
    );
  }

  if (teamQuery.isError || !teamQuery.data?.data) {
    return (
      <PageContainer className="pt-8">
        <ErrorState onRetry={() => void teamQuery.refetch()} />
      </PageContainer>
    );
  }

  const team = teamQuery.data.data;
  const recentMatches = recentMatchesQuery.data?.data ?? [];
  const upcomingMatches = upcomingMatchesQuery.data?.data ?? [];
  const table = standingsQuery.data?.data.at(0) ?? null;

  return (
    <PageContainer className="space-y-6 pt-8">
      <Card className="rounded-[34px]">
        <CardContent className="space-y-6 p-6 sm:p-7">
          <div className="grid gap-6 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <div className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/48">
                Equipa
              </div>
              <h1 className="mt-5 font-display text-4xl font-semibold text-white sm:text-5xl">
                {team.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/54">
                Página da equipa com forma recente, calendário, resultados e ligação à classificação principal.
              </p>
              <div className="mt-6">
                <TeamFormStrip form={team.form} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <StatCard label="País" value={team.country} />
              <StatCard label="Treinador" value={team.coach ?? "Por definir"} />
              <StatCard label="Estádio" value={team.stadium ?? "Por definir"} />
              <StatCard
                label="Posição"
                value={
                  team.standingSummary
                    ? `#${team.standingSummary.position}`
                    : "Sem ranking"
                }
                helper={
                  team.standingSummary
                    ? `${team.standingSummary.points} pontos`
                    : undefined
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-6">
          <Card>
            <CardContent className="space-y-4">
              <SectionHeader
                title="Próximos jogos"
                description="Agenda imediata da equipa."
              />
              {upcomingMatches.length ? (
                <MatchList matches={upcomingMatches.slice(0, 4)} variant="row" />
              ) : (
                <EmptyState
                  title="Sem próximos jogos"
                  description="Ainda não há calendário futuro carregado para esta equipa."
                />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4">
              <SectionHeader
                title="Últimos resultados"
                description="Bloco pensado para análise de forma e streaks."
              />
              {recentMatches.length ? (
                <MatchList matches={recentMatches.slice(0, 4)} variant="row" />
              ) : (
                <EmptyState
                  title="Sem resultados recentes"
                  description="Assim que houver histórico disponível, surge aqui."
                />
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="space-y-4">
              <SectionHeader
                title="Classificação"
                description="Tabela principal da competição onde a equipa compete."
              />
              <StandingsTable table={table} limitRows={6} />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4">
              <SectionHeader
                title="Extensões futuras"
                description="Espaço reservado para alertas, favoritos e notificações."
              />
              {[
                {
                  icon: Shield,
                  title: "Favoritar equipa",
                  text: "Store leve pronta para guardar equipas e criar hubs personalizados.",
                },
                {
                  icon: CalendarRange,
                  title: "Alertas de jogo",
                  text: "Boa base para notificações de golos, início e resultados finais.",
                },
                {
                  icon: MapPinned,
                  title: "Contexto local",
                  text: "Blocos reutilizáveis para estádio, viagem e próximos jogos fora.",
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
