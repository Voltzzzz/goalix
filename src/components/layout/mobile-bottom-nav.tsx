"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Radio, Search, Trophy } from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/?view=live", label: "Live", icon: Radio },
  { href: "/search", label: "Pesquisar", icon: Search },
  { href: "/search?q=liga", label: "Ligas", icon: Trophy },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed inset-x-0 bottom-4 z-40 px-4 lg:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between rounded-full border border-[#1B2A3D] bg-[#0B1623]/94 px-4 py-3 shadow-[0_30px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === "/" ? item.href === "/" : pathname === item.href;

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
              {item.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
