import { cn } from "@/lib/utils";

export function ScoreBlock({
  homeScore,
  awayScore,
  compact = false,
}: {
  homeScore: number;
  awayScore: number;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-[24px] border border-white/10 bg-black/25 px-4 py-3 text-center",
        compact ? "min-w-20 px-3 py-2" : "min-w-28 px-5 py-4",
      )}
    >
      <div
        className={cn(
          "font-display font-semibold text-white",
          compact ? "text-2xl" : "text-4xl",
        )}
      >
        <span>{homeScore}</span>
        <span className="mx-2 text-white/28">:</span>
        <span>{awayScore}</span>
      </div>
    </div>
  );
}
