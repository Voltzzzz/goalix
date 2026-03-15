import { Suspense } from "react";

import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { PageContainer } from "@/components/shared/page-container";
import { HomePageView } from "@/features/football/components/home-page";

export default function Home() {
  const renderDate = new Date().toISOString();

  return (
    <Suspense
      fallback={
        <PageContainer className="pt-8">
          <LoadingSkeleton />
        </PageContainer>
      }
    >
      <HomePageView renderDate={renderDate} />
    </Suspense>
  );
}
