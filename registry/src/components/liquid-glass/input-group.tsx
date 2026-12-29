"use client";

import { guardInputComposition } from "./input-composition";
import * as React from "react";
import { cn } from "./component-utils";
import { Button, type ButtonProps } from "./button";

const addonAlignment = {
  "inline-start": "order-first ps-2",
  "inline-end": "order-last pe-2",
  "block-start": "order-first w-full justify-start px-2 pt-1",
  "block-end": "order-last w-full justify-start px-2 pb-1",
} as const;
function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-lq=""
      data-slot="input-group"
      className={cn(
        "flex min-h-10 w-full min-w-0 items-center gap-2 rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-1 [box-shadow:inset_0_1px_2px_var(--lq-edge-shadow)] has-[textarea]:rounded-[var(--lq-panel-radius)] has-[textarea]:flex-wrap has-[textarea]:gap-y-2 has-[textarea]:[&>[data-slot=input-group-button]]:ms-auto transition-[border-color,box-shadow] duration-[var(--lq-duration)] motion-reduce:transition-none focus-within:border-[var(--lg-focus)] has-[[data-slot=input-group-control]:focus-visible]:outline-2 has-[[data-slot=input-group-control]:focus-visible]:outline-solid has-[[data-slot=input-group-control]:focus-visible]:outline-offset-2 has-[[data-slot=input-group-control]:focus-visible]:outline-[color:var(--lg-focus)] has-[[data-slot=input-group-control][aria-invalid=true]]:border-[var(--lg-danger)] has-[[data-slot=input-group-control][aria-invalid=true]]:outline-[color:var(--lg-danger)] has-[[data-slot=input-group-control]:disabled]:opacity-60 has-[[data-slot=input-group-control]:disabled]:shadow-none has-[[data-slot=input-group-control]:disabled]:[background-image:none] has-[[data-slot=input-group-control]:disabled]:border-[color:var(--lg-border)] [&>[data-slot=input-group-addon]+[data-slot=input-group-control]]:ps-0",
        className,
      )}
      {...props}
    />
  );
}
function InputGroupAddon({
  align,
  className,
  ...props
}: React.ComponentProps<"div"> & { align?: keyof typeof addonAlignment }) {
  return (
    <div
      data-lq=""
      data-slot="input-group-addon"
      data-align={align}
      className={cn(
        "flex shrink-0 items-center gap-2 px-2 text-sm font-normal tracking-normal text-[var(--lg-muted)] [&_svg:not([class*=size-])]:size-4 [&_svg]:shrink-0",
        align && addonAlignment[align],
        className,
      )}
      {...props}
    />
  );
}
function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-lq=""
      data-slot="input-group-text"
      className={cn(
        "text-sm font-normal tracking-normal leading-5 text-[var(--lg-muted)]",
        className,
      )}
      {...props}
    />
  );
}
function InputGroupInput({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-lq=""
      data-slot="input-group-control"
      className={cn(
        "h-7.5 min-w-0 flex-1 border-0 bg-transparent px-2 py-1 text-sm font-normal tracking-normal leading-5 text-[var(--lg-foreground)] outline-none placeholder:text-[var(--lg-muted)] disabled:cursor-not-allowed",
        className,
      )}
      {...props}
      onKeyDownCapture={(event) => {
        guardInputComposition(event);
        props.onKeyDownCapture?.(event);
      }}
    />
  );
}
function InputGroupTextarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-lq=""
      data-slot="input-group-control"
      className={cn(
        "min-h-24 w-full min-w-0 basis-full resize-y border-0 bg-transparent px-2 py-2 text-sm font-normal tracking-normal leading-6 text-[var(--lg-foreground)] outline-none placeholder:text-[var(--lg-muted)] disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}
function InputGroupButton({ variant = "ghost", size = "xs", ...props }: ButtonProps) {
  return <Button data-slot="input-group-button" variant={variant} size={size} {...props} />;
}
export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
};
