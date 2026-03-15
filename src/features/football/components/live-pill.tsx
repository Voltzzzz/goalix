"use client";

import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";

export function LivePill({
  minute,
  className,
}: {
  minute?: number;
  className?: string;
}) {
  const { labels } = useLocale();
  const liveLabel = labels.nav.live.toLowerCase();

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--live-green)]",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-[var(--live-green)]" />
      {minute ? `${minute}' ${liveLabel}` : labels.nav.live}
    </span>
  );
}
