import { DashboardPage } from "@/features/football/components/dashboard-page";

export default function DashboardRoute() {
  const renderDate = new Date().toISOString();

  return <DashboardPage renderDate={renderDate} />;
}
