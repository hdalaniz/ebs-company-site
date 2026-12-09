import type { ProductStatus } from "@/config/products";
import { cn } from "@/lib/cn";

/** Available uses an opaque surface so small text stays legible over photography. */
const styles: Record<ProductStatus, string> = {
  available: "border-navy/15 bg-white text-ink",
  "coming-soon": "border-teal-secondary/25 bg-sky text-teal-secondary",
  future: "border-navy/12 bg-sky/80 text-muted",
};

const defaultLabels: Record<ProductStatus, string> = {
  available: "Available",
  "coming-soon": "Coming Soon",
  future: "Future Product",
};

type ProductStatusBadgeProps = {
  status: ProductStatus;
  label?: string;
  className?: string;
};

export function ProductStatusBadge({
  status,
  label,
  className,
}: ProductStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold tracking-[0.16em] uppercase",
        styles[status],
        className,
      )}
    >
      {label ?? defaultLabels[status]}
    </span>
  );
}
