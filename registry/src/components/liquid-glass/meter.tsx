"use client";

import { Meter as Primitive } from "@base-ui/react/meter";
import { mergeClassName } from "./component-utils";

function Meter({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-lq=""
      data-slot="meter"
      className={mergeClassName<Primitive.Root.State>("grid w-full min-w-0 gap-2", className)}
      {...props}
    />
  );
}
function MeterLabel({ className, ...props }: Primitive.Label.Props) {
  return (
    <Primitive.Label
      data-lq=""
      data-slot="meter-label"
      className={mergeClassName<Primitive.Label.State>(
        "text-sm font-medium text-[var(--lg-foreground)]",
        className,
      )}
      {...props}
    />
  );
}
function MeterValue({ className, ...props }: Primitive.Value.Props) {
  return (
    <Primitive.Value
      data-lq=""
      data-slot="meter-value"
      className={mergeClassName<Primitive.Value.State>(
        "text-sm font-semibold tabular-nums text-[var(--lg-foreground)]",
        className,
      )}
      {...props}
    />
  );
}
function MeterTrack({ className, ...props }: Primitive.Track.Props) {
  return (
    <Primitive.Track
      data-lq=""
      data-slot="meter-track"
      className={mergeClassName<Primitive.Track.State>(
        "h-3 overflow-hidden rounded-full bg-[var(--lg-surface)] [box-shadow:var(--lq-inset-shadow)]",
        className,
      )}
      {...props}
    />
  );
}
function MeterIndicator({ className, ...props }: Primitive.Indicator.Props) {
  return (
    <Primitive.Indicator
      data-lq=""
      data-slot="meter-indicator"
      className={mergeClassName<Primitive.Indicator.State>(
        "h-full rounded-full bg-[var(--lg-accent)] transition-[width] duration-[calc(var(--lq-duration)*.4)] ease-out motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}
export { Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator };
