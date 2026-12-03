"use client";

import * as React from "react";

import { cn } from "./component-utils";
import { tactilePress } from "./tactile-press";
import "./switch.css";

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
      className={cn("lq-switch", className)}
    >
      <input
        type="checkbox"
        role="switch"
        data-lq="" data-slot="switch"
        className="lq-switch-input"
        disabled={disabled}
        onChange={(event) => {
          onChange?.(event);
          onCheckedChange?.(event.currentTarget.checked);
        }}
        {...props}
        {...tactilePress(props)}
      />
      <span
        aria-hidden="true"
        data-lq="" data-slot="switch-track"
        className="lq-switch-track"
      >
        <span data-lq="" data-slot="switch-thumb" className="lq-switch-thumb" />
      </span>
    </span>
  );
}

export { Switch };
