import { SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
}) {
  const content = (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-[28px] border border-dashed border-white/12 bg-white/[0.03] px-6 py-12 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-full border border-white/10 bg-white/6">
        <SearchX className="size-6 text-white/52" />
      </div>
      <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-white/52">{description}</p>
      {action ? (
        <Button
          className="mt-5"
          variant="subtle"
          asChild={Boolean(action.href)}
          onClick={action.onClick}
        >
          {action.href ? <a href={action.href}>{action.label}</a> : action.label}
        </Button>
      ) : null}
    </div>
  );

  return content;
}
