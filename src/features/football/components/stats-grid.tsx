import { BarChart3 } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import type { MatchStats } from "@/features/football/types/domain";

export function StatsGrid({ stats }: { stats: MatchStats[] }) {
  if (!stats.length) {
    return (
      <EmptyState
        title="Estatísticas ainda indisponíveis"
        description="A estrutura está pronta para receber estatísticas detalhadas assim que a API disponibilizar esse bloco."
      />
    );
  }

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {stats.map((stat) => {
        const total = Number(stat.home) + Number(stat.away);
        const homeWidth = total ? (Number(stat.home) / total) * 100 : 50;

        return (
          <div
            key={stat.label}
            className="rounded-[26px] border border-white/8 bg-white/[0.03] p-4"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-white/44">{stat.label}</p>
              <BarChart3 className="size-4 text-white/28" />
            </div>
            <div className="mt-4 flex items-end justify-between font-display text-2xl font-semibold text-white">
              <span>
                {stat.home}
                {stat.unit ?? ""}
              </span>
              <span className="text-white/40">vs</span>
              <span>
                {stat.away}
                {stat.unit ?? ""}
              </span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/6">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent),var(--brand-primary))]"
                style={{ width: `${homeWidth}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
