"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-5 lg:flex">
      {siteConfig.navigation.map((item) => {
        const isActive =
          pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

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
            {isActive ? (
              <span className="size-1.5 rounded-full bg-[var(--brand-green)]" />
            ) : null}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
