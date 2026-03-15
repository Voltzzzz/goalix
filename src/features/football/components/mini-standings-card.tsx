"use client";

import Link from "next/link";

import { useLocale } from "@/components/providers/locale-provider";
import { TeamFormStrip } from "@/components/shared/team-form-strip";
import type { StandingsTable } from "@/features/football/types/domain";

export function MiniStandingsCard({ table }: { table: StandingsTable | null }) {
  const { labels } = useLocale();

  if (!table) {
    return null;
  }

  return (
    <div className="rounded-[24px] border border-white/6 bg-[#0B1623] p-5 shadow-[0_16px_30px_rgba(0,0,0,0.16)]">
      <div className="flex items-end justify-between gap-3 border-b border-white/6 pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/32">
            {labels.home.miniStandings.label}
          </p>
          <h3 className="mt-2 font-display text-[1.15rem] font-semibold text-white">
            {table.competition.shortName}
          </h3>
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/28">
          {labels.home.miniStandings.topFive}
        </span>
      </div>

      <div className="mt-2 space-y-1">
        {table.rows.slice(0, 5).map((row, index) => (
          <Link
            key={row.team.id}
            href={`/teams/${row.team.slug}`}
            className={`grid grid-cols-[32px_minmax(0,1fr)_42px] items-center gap-3 rounded-[16px] px-3 py-3 transition-colors hover:bg-[#101D2C] ${
              index === 0 ? "border-l-2 border-l-[var(--brand-green)] bg-white/[0.02]" : ""
            }`}
          >
            <span className="font-display text-base font-semibold text-white/72">
              {row.position}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                {row.team.shortName}
              </p>
              <div className="mt-1">
                <TeamFormStrip
                  form={{ results: row.form, streakLabel: `${row.points}` }}
                  compact
                />
              </div>
            </div>
            <span className="text-right font-display text-xl font-semibold text-white">
              {row.points}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
