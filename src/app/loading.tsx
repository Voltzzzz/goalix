import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { PageContainer } from "@/components/shared/page-container";

export default function Loading() {
  return (
    <PageContainer className="pt-8">
      <LoadingSkeleton />
    </PageContainer>
  );
}
