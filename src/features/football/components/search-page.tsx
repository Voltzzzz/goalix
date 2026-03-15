"use client";

import Link from "next/link";
import { Search, SearchCode } from "lucide-react";
import { useDeferredValue, useState } from "react";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { PageContainer } from "@/components/shared/page-container";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { mockCompetitions } from "@/features/football/mock/mock-data";
import { usePopularCompetitions } from "@/features/football/hooks/use-home-feed";
import { useFootballSearch } from "@/features/football/hooks/use-search";

export function SearchPage({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const deferredQuery = useDeferredValue(query);
  const searchQuery = useFootballSearch(deferredQuery);
  const popularCompetitionsQuery = usePopularCompetitions();

  const results = searchQuery.data?.data ?? [];
  const popularCompetitions =
    popularCompetitionsQuery.data?.data ?? mockCompetitions.slice(0, 6);
  const hasEnoughQuery = deferredQuery.trim().length >= 2;

  return (
    <PageContainer className="space-y-6 pt-8">
      <Card className="rounded-[34px]">
        <CardContent className="space-y-6 p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Pesquisa</Badge>
            <Badge className="gap-1.5">
              <SearchCode className="size-3.5" />
              Jogos, equipas e competições
            </Badge>
          </div>
          <div className="space-y-4">
            <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">
              Pesquisa rápida com resultados limpos e preparados para expansão.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-white/54">
              A página aceita query string, tem UX simples e já encaixa numa futura pesquisa instantânea com debounce real.
            </p>
          </div>
          <form action="/search" className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/34" />
            <Input
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Pesquisar Arsenal, Champions League, Real Madrid..."
              className="h-13 rounded-full pl-11 pr-18"
            />
            <span className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/36 sm:inline-flex">
              Enter
            </span>
          </form>
        </CardContent>
      </Card>

      {!hasEnoughQuery ? (
        <Card>
          <CardContent className="space-y-4">
            <SectionHeader
              title="Sugestões rápidas"
              description="Escolhe uma competição popular ou escreve pelo menos 2 caracteres."
            />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {popularCompetitions.slice(0, 6).map((competition) => (
                <Link
                  key={competition.id}
                  href={`/competitions/${competition.slug}`}
                  className="rounded-[26px] border border-white/8 bg-white/[0.03] p-5 transition-colors hover:bg-white/[0.05]"
                >
                  <p className="font-display text-xl font-semibold text-white">
                    {competition.name}
                  </p>
                  <p className="mt-2 text-sm text-white/44">
                    {competition.country} • {competition.seasonLabel}
                  </p>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : searchQuery.isError ? (
        <ErrorState onRetry={() => void searchQuery.refetch()} />
      ) : searchQuery.isLoading ? (
        <Card>
          <CardContent className="space-y-3">
            <SectionHeader
              title="A pesquisar"
              description="A preparar resultados relevantes."
            />
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-24 animate-pulse rounded-[24px] bg-white/[0.04]"
              />
            ))}
          </CardContent>
        </Card>
      ) : results.length ? (
        <Card>
          <CardContent className="space-y-4">
            <SectionHeader
              title={`Resultados para "${deferredQuery}"`}
              description="Navegação direta para entidades do domínio."
            />
            <div className="space-y-3">
              {results.map((result) => (
                <Link
                  key={`${result.type}-${result.id}`}
                  href={result.href}
                  className="flex items-center justify-between gap-4 rounded-[24px] border border-white/8 bg-white/[0.03] p-4 transition-colors hover:bg-white/[0.05]"
                >
                  <div>
                    <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/36">
                      {result.badgeLabel}
                    </div>
                    <p className="mt-3 font-display text-2xl font-semibold text-white">
                      {result.title}
                    </p>
                    <p className="mt-2 text-sm text-white/46">{result.subtitle}</p>
                  </div>
                  <span className="text-sm font-semibold text-white/42">Abrir</span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : (
        <EmptyState
          title="Sem resultados de pesquisa"
          description="Não encontrámos jogos, equipas ou competições com esse termo."
        />
      )}
    </PageContainer>
  );
}
