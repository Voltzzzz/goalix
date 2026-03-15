import Link from "next/link";

import { TeamFormStrip } from "@/components/shared/team-form-strip";
import { EmptyState } from "@/components/shared/empty-state";
import type { StandingsTable as StandingsTableType } from "@/features/football/types/domain";

export function StandingsTable({
  table,
  limitRows,
}: {
  table: StandingsTableType | null;
  limitRows?: number;
}) {
  if (!table) {
    return (
      <EmptyState
        title="Classificação indisponível"
        description="A tabela vai surgir aqui assim que houver dados suficientes para a competição selecionada."
      />
    );
  }

  const rows = limitRows ? table.rows.slice(0, limitRows) : table.rows;

  return (
    <div className="overflow-hidden rounded-[28px] border border-white/8 bg-white/[0.03]">
      <div className="grid grid-cols-[56px_1.6fr_0.8fr_0.8fr] gap-3 border-b border-white/8 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/36">
        <span>#</span>
        <span>Equipa</span>
        <span>DG</span>
        <span className="text-right">Pts</span>
      </div>
      {rows.map((row) => (
        <Link
          key={row.team.id}
          href={`/teams/${row.team.slug}`}
          className="grid grid-cols-[56px_1.6fr_0.8fr_0.8fr] gap-3 border-b border-white/6 px-4 py-4 transition-colors last:border-b-0 hover:bg-white/[0.04]"
        >
          <span className="font-display text-lg font-semibold text-white/74">
            {row.position}
          </span>
          <div className="space-y-2">
            <div>
              <p className="text-sm font-semibold text-white">{row.team.name}</p>
              <p className="text-xs text-white/40">
                {row.played}J • {row.won}V {row.drawn}E {row.lost}D
              </p>
            </div>
            <TeamFormStrip
              form={{ results: row.form, streakLabel: `${row.points} pontos` }}
              compact
            />
          </div>
          <span className="text-sm font-semibold text-white/58">{row.goalDifference}</span>
          <span className="text-right font-display text-xl font-semibold text-white">
            {row.points}
          </span>
        </Link>
      ))}
    </div>
  );
}
