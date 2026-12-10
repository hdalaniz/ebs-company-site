import Image from "next/image";
import { brand } from "@/config/brand";
import { cn } from "@/lib/cn";

type BrandMarkProps = {
  className?: string;
  priority?: boolean;
  /**
   * When true, the mark is decorative (adjacent visible wordmark or parent
   * accessible name already conveys the brand). Uses empty alt.
   */
  decorative?: boolean;
};

export function BrandMark({
  className = "size-8",
  priority = false,
  decorative = false,
}: BrandMarkProps) {
  return (
    <Image
      src={brand.assets.logoMark}
      alt={decorative ? "" : brand.companyName}
      width={32}
      height={32}
      className={cn("brand-mark-shadow shrink-0 rounded-lg", className)}
      priority={priority}
      aria-hidden={decorative ? true : undefined}
    />
  );
}
