"use client";

import { Fieldset as Primitive } from "@base-ui/react/fieldset";
import { mergeClassName } from "./component-utils";

function Fieldset({ className, ...props }: Primitive.Root.Props) {
  return <Primitive.Root data-lq="" data-slot="fieldset" className={mergeClassName<Primitive.Root.State>("grid min-w-0 gap-5 rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] bg-transparent p-5", className)} {...props} />;
}
function FieldsetLegend({ className, ...props }: Primitive.Legend.Props) {
  return <Primitive.Legend data-lq="" data-slot="fieldset-legend" className={mergeClassName<Primitive.Legend.State>("px-2 text-sm font-semibold tracking-tight text-[var(--lg-foreground)]", className)} {...props} />;
}
export { Fieldset, FieldsetLegend };
