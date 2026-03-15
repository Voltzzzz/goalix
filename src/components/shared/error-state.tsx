"use client";

import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ErrorState({
  title = "Não foi possível carregar os dados",
  description = "A API pode estar indisponível. Podes tentar novamente ou continuar com o fallback local se existir.",
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center rounded-[28px] border border-rose-400/12 bg-rose-400/6 px-6 py-12 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-full border border-rose-300/15 bg-rose-300/10">
        <AlertTriangle className="size-6 text-rose-100" />
      </div>
      <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-white/58">{description}</p>
      {onRetry ? (
        <Button className="mt-5" variant="subtle" onClick={onRetry}>
          Tentar novamente
        </Button>
      ) : null}
    </div>
  );
}
