import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/page-container";

export default function NotFound() {
  return (
    <PageContainer className="pt-8">
      <EmptyState
        title="Página não encontrada"
        description="A rota pedida não existe ou ainda não foi mapeada neste projeto."
        action={{
          label: "Voltar à homepage",
          href: "/",
        }}
      />
    </PageContainer>
  );
}
