/* eslint-disable @next/next/no-img-element */
import { goalixBrand } from "@/lib/config/brand";
import { cn } from "@/lib/utils";

export function BrandLogo({
  width = 196,
  alt = goalixBrand.name,
  className,
  priority = false,
}: {
  width?: number;
  alt?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={goalixBrand.assets.logoHorizontal}
      alt={alt}
      style={{ width }}
      className={cn("h-auto max-w-full object-contain", className)}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  );
}
