"use client";

import type { HomeFeedTab } from "@/features/football/types/domain";
import { cn } from "@/lib/utils";

const tabs: Array<{ id: HomeFeedTab; label: string }> = [
  { id: "live", label: "Live" },
  { id: "today", label: "Hoje" },
  { id: "tomorrow", label: "Amanhã" },
  { id: "favorites", label: "Favoritos" },
];

export function FilterTabs({
  value,
  onChange,
}: {
  value: HomeFeedTab;
  onChange: (value: HomeFeedTab) => void;
}) {
  return (
    <div className="inline-flex w-full flex-wrap gap-2 rounded-[24px] border border-white/8 bg-white/[0.03] p-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={cn(
            "min-h-11 flex-1 rounded-[18px] px-4 py-2 text-sm font-semibold transition-all",
            value === tab.id
              ? "bg-white text-[#07111f] shadow-[0_16px_40px_rgba(255,255,255,0.14)]"
              : "text-white/56 hover:bg-white/6 hover:text-white",
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
