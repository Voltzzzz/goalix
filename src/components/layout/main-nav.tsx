"use client";

import Link from "next/link";
import {
  usePathname,
  useSearchParams,
  type ReadonlyURLSearchParams,
} from "next/navigation";

import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", key: "home" },
  { href: "/?view=live", key: "live" },
  { href: "/dashboard", key: "dashboard" },
  { href: "/search", key: "search" },
  { href: "/search?q=liga", key: "competitions" },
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
    return pathname === basePath || (basePath !== "/" && pathname.startsWith(basePath));
  }

  const expectedParams = new URLSearchParams(queryString);
  return (
    pathname === basePath &&
    [...expectedParams.entries()].every(([key, value]) => searchParams.get(key) === value)
  );
}

export function MainNav() {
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
    <nav className="hidden items-center gap-5 lg:flex">
      {items.map((item) => {
        const isActive = isItemActive(pathname, searchParams, item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "inline-flex items-center gap-2 border-b-2 pb-2 text-sm font-medium transition-all",
              isActive
                ? "border-[var(--brand-green)] text-white"
                : "border-transparent text-white/54 hover:text-white",
            )}
          >
            {isActive ? <span className="size-1.5 rounded-full bg-[var(--brand-green)]" /> : null}
            {labelByKey[item.key]}
          </Link>
        );
      })}
    </nav>
  );
}
