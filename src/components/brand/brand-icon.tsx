/* eslint-disable @next/next/no-img-element */
import { goalixBrand } from "@/lib/config/brand";
import { cn } from "@/lib/utils";

export function BrandIcon({
  size = 40,
  alt = `${goalixBrand.name} icon`,
  className,
  priority = false,
}: {
  size?: number;
  alt?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={goalixBrand.assets.icon}
      alt={alt}
      width={size}
      height={size}
      className={cn("object-contain", className)}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  );
}
