"use client";

import * as React from "react";

import { cn } from "./component-utils";

interface SwitchProps
  extends Omit<React.ComponentProps<"input">, "onChange" | "size" | "type"> {
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onCheckedChange?: (checked: boolean) => void;
}

function Switch({
  className,
  disabled,
  onChange,
  onCheckedChange,
  ...props
}: SwitchProps) {
  return (
    <span
      data-lq="" data-slot="switch-root"
      className={cn("relative inline-flex h-6 w-11 shrink-0 align-middle", className)}
    >
      <input
        type="checkbox"
        role="switch"
        data-lq="" data-slot="switch"
        className="peer absolute inset-x-0 -inset-y-2.5 z-10 m-0 h-11 w-full cursor-pointer appearance-none rounded-full opacity-0 disabled:cursor-not-allowed"
        disabled={disabled}
        onChange={(event) => {
          onChange?.(event);
          onCheckedChange?.(event.currentTarget.checked);
        }}
        {...props}
      />
      <span
        aria-hidden="true"
        data-lq="" data-slot="switch-track"
        className="flex size-full items-center rounded-full border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-0.5 shadow-[var(--lq-inset-shadow)] transition-[background-color,box-shadow] duration-[var(--lq-duration)] motion-reduce:transition-none peer-checked:[&>span]:bg-[var(--lg-accent)] peer-disabled:opacity-50 peer-disabled:shadow-none peer-disabled:[&>span]:shadow-none peer-focus-visible:outline-2 peer-focus-visible:outline-solid peer-focus-visible:outline-offset-3 peer-focus-visible:outline-[color:var(--lg-focus)] peer-checked:[&>span]:translate-x-5 rtl:peer-checked:[&>span]:-translate-x-5"
      >
        <span data-lq="" data-slot="switch-thumb" className="size-[18px] shrink-0 rounded-full border border-[color:var(--lg-border)] bg-[var(--lg-surface)] shadow-[var(--lq-control-shadow)] transition-[transform,background-color] duration-[var(--lq-duration)] motion-reduce:transition-none" />
      </span>
    </span>
  );
}

export { Switch };
