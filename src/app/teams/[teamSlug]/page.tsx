import { TeamPage } from "@/features/football/components/team-page";

export default async function TeamRoute({
  params,
}: {
  params: Promise<{ teamSlug: string }>;
}) {
  const { teamSlug } = await params;

  return <TeamPage teamSlug={teamSlug} />;
}
