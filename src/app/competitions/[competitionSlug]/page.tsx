import { CompetitionPage } from "@/features/football/components/competition-page";

export default async function CompetitionRoute({
  params,
}: {
  params: Promise<{ competitionSlug: string }>;
}) {
  const { competitionSlug } = await params;

  return <CompetitionPage competitionSlug={competitionSlug} />;
}
