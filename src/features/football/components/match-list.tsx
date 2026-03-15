import type { Match } from "@/features/football/types/domain";
import { MatchCard } from "@/features/football/components/match-card";
import { MatchRow } from "@/features/football/components/match-row";

export function MatchList({
  matches,
  variant = "card",
}: {
  matches: Match[];
  variant?: "card" | "row";
}) {
  if (variant === "row") {
    return (
      <div className="space-y-3">
        {matches.map((match) => (
          <MatchRow key={match.id} match={match} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {matches.map((match) => (
        <MatchCard key={match.id} match={match} />
      ))}
    </div>
  );
}
