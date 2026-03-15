"use client";

import Link from "next/link";
import {
  usePathname,
  useSearchParams,
  type ReadonlyURLSearchParams,
} from "next/navigation";
import { Home, LayoutDashboard, Radio, Search, Trophy } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", key: "home", icon: Home },
  { href: "/?view=live", key: "live", icon: Radio },
  { href: "/dashboard", key: "dashboard", icon: LayoutDashboard },
  { href: "/search", key: "search", icon: Search },
  { href: "/search?q=liga", key: "competitions", icon: Trophy },
] as const;

function isItemActive(
  pathname: string,
  searchParams: ReadonlyURLSearchParams,
  href: string,
) {
  const [basePath, queryString] = href.split("?");

  if (href === "/") {
    return pathname === "/" && searchParams.get("view") !== "live";
  }

  if (!queryString) {
    return pathname === basePath;
  }

  const expectedParams = new URLSearchParams(queryString);
  return (
    pathname === basePath &&
    [...expectedParams.entries()].every(([key, value]) => searchParams.get(key) === value)
  );
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { labels } = useLocale();

  const labelByKey = {
    home: labels.nav.home,
    live: labels.nav.live,
    dashboard: labels.nav.dashboard,
    search: labels.nav.search,
    competitions: labels.nav.competitions,
  } as const;

  return (
    <div className="fixed inset-x-0 bottom-4 z-40 px-4 lg:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between rounded-full border border-[#1B2A3D] bg-[#0B1623]/94 px-4 py-3 shadow-[0_30px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = isItemActive(pathname, searchParams, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-w-16 flex-col items-center gap-1 rounded-2xl px-3 py-2 text-[11px] font-semibold",
                isActive ? "text-white" : "text-white/42",
              )}
            >
              <Icon className={cn("size-5", isActive && "text-[var(--accent)]")} />
              {labelByKey[item.key]}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
