"use client";

import { ArrowUpRight, Search } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function SearchBar({
  className,
  defaultValue = "",
}: {
  className?: string;
  defaultValue?: string;
}) {
  const { labels } = useLocale();

  return (
    <form action="/search" className={cn("relative", className)}>
      <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/34" />
      <Input
        name="q"
        defaultValue={defaultValue}
        placeholder={labels.search.placeholder}
        className="h-9 rounded-[14px] border-white/8 bg-[#0D1926] pl-10 pr-14 placeholder:text-white/28 focus:border-[rgba(25,242,138,0.18)] focus:bg-[#101D2C]"
      />
      <button
        type="submit"
        className="absolute right-1.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-[10px] text-white/46 transition-all hover:bg-white/[0.04] hover:text-white"
        aria-label={labels.search.submitAria}
      >
        <ArrowUpRight className="size-3.5" />
      </button>
    </form>
  );
}
