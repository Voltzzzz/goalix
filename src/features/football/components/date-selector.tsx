"use client";

import type { HomeFeedTab } from "@/features/football/types/domain";
import { cn } from "@/lib/utils";

function buildDateLabel(referenceDate: string, offset: number) {
  const value = new Date(referenceDate);
  value.setDate(value.getDate() + offset);

  return {
    short: new Intl.DateTimeFormat("pt-PT", {
      weekday: "short",
      day: "numeric",
      month: "short",
    }).format(value),
    numeric: new Intl.DateTimeFormat("pt-PT", {
      day: "2-digit",
      month: "2-digit",
    }).format(value),
  };
}

export function DateSelector({
  referenceDate,
  activeTab,
  onChange,
}: {
  referenceDate: string;
  activeTab: HomeFeedTab;
  onChange: (tab: Extract<HomeFeedTab, "today" | "tomorrow">) => void;
}) {
  const dateItems = [
    {
      key: "live-anchor",
      label: "Hoje",
      helper: buildDateLabel(referenceDate, 0),
      tab: "today" as const,
    },
    {
      key: "tomorrow-anchor",
      label: "Amanhã",
      helper: buildDateLabel(referenceDate, 1),
      tab: "tomorrow" as const,
    },
  ];

  return (
    <div className="flex items-center gap-4 overflow-x-auto pb-1">
      {dateItems.map((item) => {
        const selected = activeTab === item.tab;

        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onChange(item.tab)}
            className={cn(
              "min-w-24 border-b pb-2 text-left transition-colors",
              selected
                ? "border-[var(--brand-green)] text-white"
                : "border-transparent text-white/46 hover:text-white",
            )}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/28">
              {item.helper.numeric}
            </p>
            <p className="mt-1 text-sm font-semibold">{item.label}</p>
            <p className="mt-1 text-xs text-white/34">
              {item.helper.short}
            </p>
          </button>
        );
      })}
    </div>
  );
}
