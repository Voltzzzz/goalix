import { MatchDetailsPage } from "@/features/football/components/match-details-page";

export default async function MatchPage({
  params,
}: {
  params: Promise<{ matchId: string }>;
}) {
  const { matchId } = await params;

  return <MatchDetailsPage matchId={matchId} />;
}
