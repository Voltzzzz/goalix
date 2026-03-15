"use client";

import { useLocale } from "@/components/providers/locale-provider";
import type { HomeFeedTab } from "@/features/football/types/domain";
import { cn } from "@/lib/utils";

function buildDateLabel(referenceDate: string, offset: number, intlLocale: string) {
  const value = new Date(referenceDate);
  value.setDate(value.getDate() + offset);

  return {
    short: new Intl.DateTimeFormat(intlLocale, {
      weekday: "short",
      day: "numeric",
      month: "short",
    }).format(value),
    numeric: new Intl.DateTimeFormat(intlLocale, {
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
  const { intlLocale, labels } = useLocale();
  const dateItems = [
    {
      key: "today-anchor",
      label: labels.date.today,
      helper: buildDateLabel(referenceDate, 0, intlLocale),
      tab: "today" as const,
    },
    {
      key: "tomorrow-anchor",
      label: labels.date.tomorrow,
      helper: buildDateLabel(referenceDate, 1, intlLocale),
      tab: "tomorrow" as const,
    },
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1">
      {dateItems.map((item) => {
        const selected = activeTab === item.tab;

        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onChange(item.tab)}
            className={cn(
              "min-w-[108px] rounded-[14px] border px-3 py-2.5 text-left transition-all",
              selected
                ? "border-[var(--brand-green)] bg-[rgba(0,230,77,0.1)] text-white"
                : "border-white/8 bg-white/[0.04] text-white/74 hover:border-white/14 hover:bg-white/[0.08] hover:text-white",
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/34">
                  {item.helper.numeric}
                </p>
                <p className="mt-1.5 text-sm font-semibold">{item.label}</p>
              </div>
              <span
                className={cn(
                  "rounded-full px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.18em]",
                  selected ? "bg-white/10 text-white/78" : "bg-black/20 text-white/34",
                )}
              >
                {item.tab === "today" ? "D0" : "D+1"}
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-white/42">{item.helper.short}</p>
          </button>
        );
      })}
    </div>
  );
}
