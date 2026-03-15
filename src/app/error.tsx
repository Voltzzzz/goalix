"use client";

import { ErrorState } from "@/components/shared/error-state";
import { PageContainer } from "@/components/shared/page-container";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <PageContainer className="pt-8">
      <ErrorState
        title="Algo correu mal na aplicação"
        description="O layout global encontrou um erro inesperado. Podes tentar recarregar esta rota."
        onRetry={reset}
      />
    </PageContainer>
  );
}
