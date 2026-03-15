"use client";

import { ChevronDown, Languages } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/messages";

export function LanguageSwitcher({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { locale, setLocale, supportedLocales, localeNames, labels } = useLocale();

  return (
    <div
      className={cn(
        "relative",
        compact ? "w-[108px]" : "w-[92px]",
        className,
      )}
    >
      <Languages className="pointer-events-none absolute left-3 top-1/2 z-10 size-3.5 -translate-y-1/2 text-white/42" />
      <select
        value={locale}
        onChange={(event) => setLocale(event.target.value as Locale)}
        aria-label={labels.header.language}
        className={cn(
          "h-10 w-full appearance-none rounded-full border border-white/10 bg-white/[0.03] pl-8 pr-8 text-[11px] font-semibold uppercase tracking-[0.16em] text-white outline-none transition-colors hover:border-white/16 hover:bg-white/[0.05] focus:border-[var(--accent)] focus:bg-[#0D1926]",
          compact && "h-11 rounded-[14px] bg-[#0D1926]",
        )}
      >
        {supportedLocales.map((currentLocale) => (
          <option key={currentLocale} value={currentLocale}>
            {localeNames[currentLocale as Locale]}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-white/36" />
    </div>
  );
}
