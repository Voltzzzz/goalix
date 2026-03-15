import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

export function SectionHeader({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: {
    label: string;
    href: string;
  };
  className?: string;
}) {
  return (
    <div className={cn("flex items-end justify-between gap-4", className)}>
      <div className="space-y-1.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/36">
          ScoreIQ Football
        </p>
        <div>
          <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-1 max-w-2xl text-sm text-white/52">{description}</p>
          ) : null}
        </div>
      </div>
      {action ? (
        <Link
          href={action.href}
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/72 transition-colors hover:bg-white/8 hover:text-white sm:inline-flex"
        >
          {action.label}
          <ChevronRight className="size-4" />
        </Link>
      ) : null}
    </div>
  );
}
