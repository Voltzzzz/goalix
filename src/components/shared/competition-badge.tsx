import Link from "next/link";

import type { Competition } from "@/features/football/types/domain";

export function CompetitionBadge({ competition }: { competition: Competition }) {
  return (
    <Link
      href={`/competitions/${competition.slug}`}
      className="inline-flex rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/68 transition-colors hover:bg-white/10 hover:text-white"
    >
      {competition.shortName}
    </Link>
  );
}
