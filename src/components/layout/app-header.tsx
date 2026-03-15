"use client";

import Link from "next/link";
import { Suspense } from "react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { MainNav } from "@/components/layout/main-nav";
import { useLocale } from "@/components/providers/locale-provider";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { SearchBar } from "@/components/shared/search-bar";

export function AppHeader() {
  const { intlLocale, labels } = useLocale();
  const todayLabel = new Intl.DateTimeFormat(intlLocale, {
    weekday: "short",
    day: "numeric",
    month: "long",
  }).format(new Date());

  return (
    <header className="sticky top-0 z-40 border-b border-white/6 bg-[#07111A]/94 backdrop-blur-lg">
      <div className="mx-auto flex max-w-[1460px] items-center gap-4 px-4 py-2.5 sm:px-6 xl:px-8">
        <Link href="/" className="flex shrink-0 items-center py-1">
          <BrandLogo width={168} priority className="min-w-[144px] sm:min-w-[168px]" />
        </Link>

        <Suspense fallback={<div className="hidden lg:block" />}>
          <MainNav />
        </Suspense>

        <div className="ml-auto hidden xl:block xl:max-w-[400px] xl:flex-1">
          <SearchBar />
        </div>

        <div className="hidden items-center gap-3 xl:flex">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8EA0B5]">
            {todayLabel}
          </span>
          <span className="hidden h-3 w-px bg-white/8 2xl:block" />
          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8EA0B5] 2xl:inline">
            {labels.header.slogan}
          </span>
        </div>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <LanguageSwitcher />
          <Link
            href="/sign-in"
            className="inline-flex h-10 items-center justify-center rounded-full bg-[var(--accent)] px-4 text-sm font-semibold text-black transition-colors hover:bg-[#12e07b]"
          >
            {labels.header.signIn}
          </Link>
        </div>
      </div>

      <div className="space-y-2.5 px-4 pb-2.5 xl:hidden">
        <SearchBar className="mx-auto max-w-[1460px]" />
        <div className="mx-auto flex max-w-[1460px] items-center justify-between gap-2">
          <LanguageSwitcher compact />
          <Link
            href="/sign-in"
            className="inline-flex h-11 min-w-[120px] items-center justify-center rounded-[14px] bg-[var(--accent)] px-4 text-sm font-semibold text-black transition-colors hover:bg-[#12e07b]"
          >
            {labels.header.signIn}
          </Link>
        </div>
      </div>
    </header>
  );
}
