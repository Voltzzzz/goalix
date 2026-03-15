import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]/70",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--accent)] px-4 py-2.5 text-[var(--accent-foreground)] shadow-[0_12px_32px_rgba(57,208,122,0.18)] hover:bg-[var(--accent-strong)]",
        ghost:
          "bg-transparent px-3 py-2 text-[var(--muted-foreground)] hover:bg-white/6 hover:text-white",
        subtle:
          "border border-white/10 bg-white/6 px-4 py-2.5 text-white hover:border-white/20 hover:bg-white/10",
      },
      size: {
        default: "h-11",
        sm: "h-9 px-3 text-xs",
        lg: "h-12 px-5",
        icon: "size-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
