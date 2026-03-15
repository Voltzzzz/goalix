import Link from "next/link";

import { BrandLogo } from "@/components/brand/brand-logo";
import { MainNav } from "@/components/layout/main-nav";
import { SearchBar } from "@/components/shared/search-bar";
import { siteConfig } from "@/lib/config/site";

export function AppHeader() {
  const todayLabel = new Intl.DateTimeFormat("pt-PT", {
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

        <MainNav />

        <div className="ml-auto hidden xl:block xl:flex-1 xl:max-w-[400px]">
          <SearchBar />
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8EA0B5]">
            {todayLabel}
          </span>
          <span className="hidden h-3 w-px bg-white/8 2xl:block" />
          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8EA0B5] 2xl:inline">
            {siteConfig.slogan}
          </span>
        </div>
      </div>
      <div className="px-4 pb-2.5 xl:hidden">
        <SearchBar className="mx-auto max-w-[1460px]" />
      </div>
    </header>
  );
}
