"use client";

import { Fieldset as Primitive } from "@base-ui/react/fieldset";
import { mergeClassName } from "./component-utils";

function Fieldset({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-lq=""
      data-slot="fieldset"
      className={mergeClassName<Primitive.Root.State>(
        "grid min-w-0 gap-5 rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] bg-[color-mix(in_srgb,var(--lg-bg)_35%,var(--lg-surface))] p-[clamp(.75rem,4vw,1.25rem)]",
        className,
      )}
      {...props}
    />
  );
}
function FieldsetLegend({ className, ...props }: Primitive.Legend.Props) {
  return (
    <Primitive.Legend
      data-lq=""
      data-slot="fieldset-legend"
      className={mergeClassName<Primitive.Legend.State>(
        "max-w-full px-2 text-sm font-semibold leading-snug [overflow-wrap:anywhere] tracking-tight text-[var(--lg-foreground)]",
        className,
      )}
      {...props}
    />
  );
}
export { Fieldset, FieldsetLegend };
