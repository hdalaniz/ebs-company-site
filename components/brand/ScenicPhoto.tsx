import Image from "next/image";
import { cn } from "@/lib/cn";

type ScenicPhotoProps = {
  src: string;
  alt: string;
  priority?: boolean;
  objectPosition?: string;
  className?: string;
  /** Overlay treatment for different homepage placements. */
  variant?: "hero" | "band" | "cta";
  /**
   * When false with variant="hero", skips the shared photo-scrim-hero.
   * Defaults to true so other pages are unchanged.
   */
  showHeroScrim?: boolean;
  /**
   * When false with variant="cta", skips the shared photo-scrim-cta so the
   * caller can supply a custom overlay (homepage FinalCta). Defaults to true.
   */
  showCtaScrim?: boolean;
};

export function ScenicPhoto({
  src,
  alt,
  priority = false,
  objectPosition = "object-center",
  className,
  variant = "hero",
  showHeroScrim = true,
  showCtaScrim = true,
}: ScenicPhotoProps) {
  return (
    <div className={cn("absolute inset-0", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className={cn("object-cover", objectPosition)}
      />
      {variant === "hero" ? (
        <>
          {showHeroScrim ? (
            <div className="photo-scrim-hero" aria-hidden="true" />
          ) : null}
          <div className="photo-accent-glow" aria-hidden="true" />
          <div className="photo-fade-bottom" aria-hidden="true" />
        </>
      ) : null}
      {variant === "band" ? (
        <>
          <div className="photo-scrim-band" aria-hidden="true" />
          <div className="photo-fade-edges" aria-hidden="true" />
        </>
      ) : null}
      {variant === "cta" && showCtaScrim ? (
        <div className="photo-scrim-cta" aria-hidden="true" />
      ) : null}
    </div>
  );
}
