import { cn } from "@/lib/utils";

export function PageContainer({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <main className={cn("mx-auto w-full max-w-[1460px] px-4 pb-24 pt-6 sm:px-6 xl:px-8", className)}>
      {children}
    </main>
  );
}
