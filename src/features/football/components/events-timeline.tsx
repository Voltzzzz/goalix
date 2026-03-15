import { ArrowLeftRight, CircleDot, Flag, ShieldAlert } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import type { MatchEvent } from "@/features/football/types/domain";

const eventIcons = {
  goal: CircleDot,
  "card-yellow": ShieldAlert,
  "card-red": ShieldAlert,
  substitution: ArrowLeftRight,
  period: Flag,
  var: Flag,
};

export function EventsTimeline({ events }: { events: MatchEvent[] }) {
  if (!events.length) {
    return (
      <EmptyState
        title="Sem eventos registados"
        description="Quando houver feed detalhado da API, a timeline vai preencher automaticamente esta secção."
      />
    );
  }

  return (
    <div className="space-y-3">
      {events.map((event) => {
        const Icon = eventIcons[event.type];

        return (
          <div
            key={event.id}
            className="flex items-start gap-4 rounded-[24px] border border-white/8 bg-white/[0.03] p-4"
          >
            <div className="flex size-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6">
              <Icon className="size-4 text-[var(--accent)]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-semibold text-white">
                  {event.minute}&apos;
                </span>
                <span className="text-sm font-semibold text-white">{event.playerName}</span>
              </div>
              {event.secondaryText ? (
                <p className="mt-1 text-sm text-white/48">{event.secondaryText}</p>
              ) : null}
            </div>
            <div className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/38">
              {event.isHomeTeam ? "Casa" : "Fora"}
            </div>
          </div>
        );
      })}
    </div>
  );
}
