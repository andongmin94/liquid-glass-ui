"use client";

import * as React from "react";

import { cn } from "./component-utils";
import { commitCheckedChange, prepareCheckedChange } from "./checked-change";
import { tactilePress } from "./tactile-press";
import "./control-state.css";

type CheckedState = boolean | "indeterminate";

interface CheckboxProps extends Omit<
  React.ComponentProps<"input">,
  "checked" | "defaultChecked" | "onChange" | "size" | "type"
> {
  checked?: CheckedState;
  defaultChecked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onCheckedChange?: (checked: boolean) => void;
}

function Checkbox({
  checked,
  className,
  defaultChecked,
  disabled,
  onChange,
  onCheckedChange,
  onClickCapture,
  readOnly,
  ref,
  ...props
}: CheckboxProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const isIndeterminate = checked === "indeterminate";

  React.useLayoutEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = isIndeterminate;
    }
  }, [isIndeterminate]);

  const setRef = React.useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node;

      const cleanup = typeof ref === "function" ? ref(node) : undefined;
      if (ref && typeof ref !== "function") ref.current = node;

      return () => {
        inputRef.current = null;
        if (typeof cleanup === "function") cleanup();
        else if (typeof ref === "function") ref(null);
        else if (ref) ref.current = null;
      };
    },
    [ref],
  );

  return (
    <span
      data-lq=""
      data-slot="checkbox-root"
      className={cn("relative inline-flex size-5 shrink-0 align-middle", className)}
    >
      <input
        ref={setRef}
        type="checkbox"
        data-lq=""
        data-slot="checkbox"
        className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer appearance-none rounded-[var(--lq-small-radius)] opacity-0 disabled:cursor-not-allowed"
        checked={checked === "indeterminate" ? false : checked}
        defaultChecked={checked === undefined ? defaultChecked : undefined}
        disabled={disabled}
        readOnly={readOnly}
        aria-readonly={readOnly || undefined}
        aria-checked={isIndeterminate ? "mixed" : undefined}
        onClickCapture={(event) => {
          onClickCapture?.(event);
          if (readOnly) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          prepareCheckedChange(event);
        }}
        onChange={(event) => {
          if (readOnly || !commitCheckedChange(event, onChange, onCheckedChange)) return;

          if (isIndeterminate) {
            event.currentTarget.indeterminate = true;
          }
        }}
        {...props}
        {...tactilePress(props)}
      />
      <span
        aria-hidden="true"
        className="lq-check-surface relative flex size-5 items-center justify-center rounded-[var(--lq-small-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] text-[var(--lg-accent)] [box-shadow:var(--lq-inset-shadow)] peer-checked:border-[color:var(--lg-accent)] peer-checked:bg-[var(--lq-selected)] peer-disabled:opacity-50 peer-disabled:shadow-none peer-disabled:border-[color:var(--lg-muted)]/40 peer-focus-visible:outline-2 peer-focus-visible:outline-solid peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[color:var(--lg-focus)] peer-indeterminate:border-[color:var(--lg-accent)] peer-indeterminate:bg-[var(--lq-selected)] peer-checked:[&_[data-check]]:opacity-100 peer-indeterminate:[&_[data-indeterminate]]:opacity-100"
      >
        <svg
          data-check=""
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute size-3.5 opacity-0 transition-opacity duration-[var(--lq-duration)] motion-reduce:transition-none"
        >
          <path d="m5 12 4 4L19 6" />
        </svg>
        <svg
          data-indeterminate=""
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="absolute size-3.5 opacity-0 transition-opacity duration-[var(--lq-duration)] motion-reduce:transition-none"
        >
          <path d="M5 12h14" />
        </svg>
      </span>
    </span>
  );
}

export { Checkbox, type CheckedState };
