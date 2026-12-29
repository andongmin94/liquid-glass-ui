"use client";

import { guardInputComposition } from "./input-composition";
import * as React from "react";

import { cn } from "./component-utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-lq=""
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] px-3 py-2 text-sm font-normal tracking-normal text-[var(--lg-foreground)] [box-shadow:inset_0_1px_2px_var(--lq-edge-shadow)] outline-hidden transition-[box-shadow,border-color] duration-[var(--lq-duration)] motion-reduce:transition-none file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[var(--lg-muted)] focus:border-[color:var(--lg-focus)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--lg-focus)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:[background-image:none] disabled:border-[color:var(--lg-border)] read-only:border-[color:var(--lg-border)] read-only:shadow-none read-only:[background-image:none] read-only:bg-[var(--lq-soft)] aria-invalid:border-[var(--lg-danger)] aria-invalid:focus-visible:outline-[color:var(--lg-danger)]",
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

export { Input, guardInputComposition };
