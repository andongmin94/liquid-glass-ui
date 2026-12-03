import * as React from "react";

import { cn } from "./component-utils";

interface ImageCardProps extends React.ComponentProps<"figure"> {
  src: string;
  alt: string;
  caption?: React.ReactNode;
  imageClassName?: string;
}

function ImageCard({
  src,
  alt,
  caption,
  children,
  imageClassName,
  className,
  ...props
}: ImageCardProps) {
  return (
    <figure
      data-lq="" data-slot="image-card"
      className={cn(
        "w-full max-w-sm overflow-hidden rounded-[var(--lq-panel-radius)] border border-transparent bg-[var(--lg-surface)] text-[var(--lg-foreground)] [box-shadow:var(--lq-control-shadow)]",
        className,
      )}
      {...props}
    >
      <img
        data-lq="" data-slot="image-card-image"
        src={src}
        alt={alt}
        className={cn("aspect-[4/3] w-full object-cover", imageClassName)}
      />
      {children}
      {caption !== undefined ? (
        <figcaption
          data-lq="" data-slot="image-card-caption"
          className="border-t border-[var(--lg-border)] bg-[var(--lg-surface)] px-4 py-3 text-sm leading-relaxed"
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export { ImageCard };
export type { ImageCardProps };
