"use client";

import { Field as Primitive } from "@base-ui/react/field";
import { mergeClassName } from "./component-utils";

function Field({ className, ...props }: Primitive.Root.Props) {
  return <Primitive.Root data-lq="" data-slot="field" className={mergeClassName<Primitive.Root.State>("grid min-w-0 gap-2", className)} {...props} />;
}
function FieldLabel({ className, ...props }: Primitive.Label.Props) {
  return <Primitive.Label data-lq="" data-slot="field-label" className={mergeClassName<Primitive.Label.State>("w-fit text-sm font-semibold text-[var(--lg-foreground)] data-disabled:opacity-60", className)} {...props} />;
}
function FieldControl({ className, ...props }: Primitive.Control.Props) {
  return <Primitive.Control data-lq="" data-slot="field-control" className={mergeClassName<Primitive.Control.State>(
    "h-10 w-full min-w-0 rounded-[var(--lg-radius)] border border-transparent bg-[var(--lg-surface)] px-3 text-sm font-normal tracking-normal text-[var(--lg-foreground)] [box-shadow:var(--lq-inset-shadow)] outline-none transition-[box-shadow,border-color] duration-[var(--lq-duration)] motion-reduce:transition-none placeholder:text-[var(--lg-muted)] focus-visible:border-[var(--lg-focus)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--lg-focus)] data-invalid:border-[var(--lg-danger)] aria-invalid:border-[var(--lg-danger)] aria-invalid:focus-visible:outline-[color:var(--lg-danger)] read-only:[box-shadow:none] read-only:[background-image:none] read-only:border-[color:var(--lg-border)] read-only:bg-[var(--lq-soft)] disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:[background-image:none] disabled:border-[color:var(--lg-border)]", className,
  )} {...props} />;
}
function FieldDescription({ className, ...props }: Primitive.Description.Props) {
  return <Primitive.Description data-lq="" data-slot="field-description" className={mergeClassName<Primitive.Description.State>("text-sm leading-relaxed text-[var(--lg-muted)]", className)} {...props} />;
}
function FieldError({ className, ...props }: Primitive.Error.Props) {
  return <Primitive.Error data-lq="" data-slot="field-error" className={mergeClassName<Primitive.Error.State>("text-sm leading-relaxed font-medium text-[var(--lg-danger)]", className)} {...props} />;
}
const FieldValidity = Primitive.Validity;
const FieldItem = Primitive.Item;
export { Field, FieldLabel, FieldControl, FieldDescription, FieldError, FieldValidity, FieldItem };
