import { Skeleton } from "@/components/ui/skeleton";

export function LoadingSkeleton({
  variant = "page",
}: {
  variant?: "page" | "list" | "table";
}) {
  if (variant === "table") {
    return (
      <div className="space-y-3 rounded-[28px] border border-white/8 bg-white/[0.03] p-5">
        <Skeleton className="h-5 w-32" />
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-14 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-28 w-full rounded-[28px]" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Skeleton className="h-[260px] w-full rounded-[32px]" />
      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-28 w-full rounded-[28px]" />
          ))}
        </div>
        <div className="space-y-4">
          <Skeleton className="h-[220px] w-full rounded-[28px]" />
          <Skeleton className="h-[280px] w-full rounded-[28px]" />
        </div>
      </div>
    </div>
  );
}
