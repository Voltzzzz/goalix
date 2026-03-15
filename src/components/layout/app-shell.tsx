import { Suspense } from "react";

import { AppHeader } from "@/components/layout/app-header";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(20,120,255,0.08),transparent_28%),radial-gradient(circle_at_top_right,rgba(57,208,122,0.06),transparent_20%)]" />
      <AppHeader />
      <div className="relative z-10">{children}</div>
      <Suspense fallback={null}>
        <MobileBottomNav />
      </Suspense>
    </div>
  );
}
