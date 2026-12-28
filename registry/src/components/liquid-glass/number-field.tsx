"use client";

import { useFormReset } from "./use-form-reset";

import { NumberField as Primitive } from "@base-ui/react/number-field";
import { mergeClassName } from "./component-utils";
import { tactilePress } from "./tactile-press";
import "./control-state.css";

function NumberField({ className, ...props }: Primitive.Root.Props) {
  const reset = useFormReset<HTMLInputElement>(
    props.value !== undefined,
    props.inputRef,
    props.form,
  );
  return (
    <Primitive.Root
      data-lq=""
      data-slot="number-field"
      className={mergeClassName<Primitive.Root.State>("grid min-w-0 gap-2", className)}
      key={reset.key}
      {...props}
      inputRef={reset.ref}
    />
  );
}
function NumberFieldGroup({ className, ...props }: Primitive.Group.Props) {
  return (
    <Primitive.Group
      data-lq=""
      data-slot="number-field-group"
      className={mergeClassName<Primitive.Group.State>(
        "inline-flex h-10 w-fit max-w-full items-center gap-1 rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-1 [box-shadow:inset_0_1px_2px_var(--lq-edge-shadow)] focus-within:border-[color:var(--lg-focus)] has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-solid has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-[color:var(--lg-focus)] has-[input[aria-invalid=true]]:border-[color:var(--lg-danger)] has-[input[aria-invalid=true]]:outline-[color:var(--lg-danger)] data-disabled:border-[color:var(--lg-border)] data-disabled:opacity-60 data-disabled:shadow-none data-disabled:[background-image:none]",
        className,
      )}
      {...props}
    />
  );
}
function NumberFieldInput({ className, ...props }: Primitive.Input.Props) {
  return (
    <Primitive.Input
      data-lq=""
      data-slot="number-field-input"
      className={mergeClassName<Primitive.Input.State>(
        "h-7.5 w-20 min-w-0 flex-1 bg-transparent text-center text-sm font-medium tracking-normal tabular-nums text-[var(--lg-foreground)] outline-none disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
const stepClass =
  "inline-flex size-7.5 shrink-0 cursor-pointer items-center justify-center rounded-[max(var(--lq-small-radius),calc(var(--lg-radius)-4px))] border border-transparent bg-[var(--lg-surface)] text-lg font-medium text-[var(--lg-foreground)] [box-shadow:var(--lq-control-shadow)] outline-none transition-[background-color,box-shadow] duration-[var(--lq-duration)] motion-reduce:transition-none hover:bg-[var(--lq-soft)] active:bg-[var(--lq-selected)] active:[box-shadow:var(--lq-inset-shadow)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--lg-focus)] data-disabled:pointer-events-none data-disabled:opacity-40 data-disabled:shadow-none";
function NumberFieldDecrement({
  className,
  children = (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <path d="M5 12h14" />
    </svg>
  ),
  ...props
}: Primitive.Decrement.Props) {
  return (
    <Primitive.Decrement
      data-lq=""
      data-slot="number-field-decrement"
      className={mergeClassName<Primitive.Decrement.State>(stepClass, className)}
      {...props}
      {...tactilePress(props)}
    >
      {children}
    </Primitive.Decrement>
  );
}
function NumberFieldIncrement({
  className,
  children = (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <path d="M5 12h14M12 5v14" />
    </svg>
  ),
  ...props
}: Primitive.Increment.Props) {
  return (
    <Primitive.Increment
      data-lq=""
      data-slot="number-field-increment"
      className={mergeClassName<Primitive.Increment.State>(stepClass, className)}
      {...props}
      {...tactilePress(props)}
    >
      {children}
    </Primitive.Increment>
  );
}
const NumberFieldScrubArea = Primitive.ScrubArea;
export {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldIncrement,
  NumberFieldDecrement,
  NumberFieldScrubArea,
};
