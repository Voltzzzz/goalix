import type { TeamForm } from "@/features/football/types/domain";
import { cn } from "@/lib/utils";

const resultClasses = {
  W: "bg-emerald-400/16 text-emerald-200",
  D: "bg-amber-400/16 text-amber-100",
  L: "bg-rose-400/16 text-rose-100",
};

export function TeamFormStrip({
  form,
  compact = false,
}: {
  form?: TeamForm;
  compact?: boolean;
}) {
  if (!form) {
    return null;
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        {form.results.map((result, index) => (
          <span
            key={`${result}-${index}`}
            className={cn(
              "inline-flex items-center justify-center rounded-full font-semibold",
              compact ? "size-7 text-[11px]" : "size-8 text-xs",
              resultClasses[result],
            )}
          >
            {result}
          </span>
        ))}
      </div>
      {!compact ? (
        <p className="text-xs font-medium text-white/44">{form.streakLabel}</p>
      ) : null}
    </div>
  );
}
