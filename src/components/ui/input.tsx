import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-2 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-white/20 focus:bg-white/8 focus-visible:ring-2 focus-visible:ring-[var(--ring)]/60",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
