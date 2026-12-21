import * as React from "react";

import { cn } from "./component-utils";
import { GlassSurface } from "./glass-theme";

interface ImageCardProps extends React.ComponentProps<"figure"> {
  src: string;
  alt: string;
  caption?: React.ReactNode;
  captionPlacement?: "below" | "overlay";
  imageClassName?: string;
}

function ImageCard({
  src,
  alt,
  caption,
  captionPlacement = "below",
  children,
  imageClassName,
  className,
  ...props
}: ImageCardProps) {
  return (
    <figure
      data-lq=""
      data-slot="image-card"
      className={cn(
        "relative isolate w-full max-w-sm overflow-hidden rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] text-[var(--lg-foreground)] [box-shadow:var(--lq-panel-shadow)]",
        className,
      )}
      {...props}
    >
      <img
        data-lq=""
        data-slot="image-card-image"
        data-glisse-backdrop={captionPlacement === "overlay" ? "" : undefined}
        src={src}
        alt={alt}
        className={cn("aspect-[4/3] w-full object-cover", imageClassName)}
      />
      {children}
      {caption !== undefined ? (
        <figcaption
          data-lq=""
          data-slot="image-card-caption"
          data-placement={captionPlacement}
          className={
            captionPlacement === "overlay"
              ? "absolute inset-x-3 bottom-3 text-sm leading-relaxed"
              : "border-t border-[var(--lg-border)] bg-[var(--lg-surface)] px-4 py-3 text-sm leading-relaxed"
          }
        >
          {captionPlacement === "overlay" ? (
            <GlassSurface className="lq-inset-glass px-3 py-2.5">{caption}</GlassSurface>
          ) : (
            caption
          )}
        </figcaption>
      ) : null}
    </figure>
  );
}

export { ImageCard };
export type { ImageCardProps };
