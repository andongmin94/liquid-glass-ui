/*
 * Portions adapted from shadcn/ui: https://github.com/shadcn-ui/ui
 *
 * MIT License
 *
 * Copyright (c) 2023 shadcn
 * Copyright (c) 2026 andongmin94
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

"use client";

import { useFormReset } from "./use-form-reset";

import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";

import { cn } from "./component-utils";

function InputOTP({
  className,
  containerClassName,
  onPaste,
  onPasteCapture,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string;
}) {
  const reset = useFormReset<HTMLInputElement>(props.value !== undefined, props.ref, props.form);
  return (
    <OTPInput
      key={reset.key}
      data-lq=""
      data-slot="input-otp"
      containerClassName={cn(
        "flex min-w-0 max-w-full items-center gap-2 has-disabled:opacity-50",
        containerClassName,
      )}
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
      ref={reset.ref}
      onPasteCapture={(event) => {
        onPasteCapture?.(event);
        // input-otp transforms the clipboard before calling its own onPaste.
        if (!event.currentTarget.readOnly && !event.isPropagationStopped()) onPaste?.(event);
        if (event.currentTarget.readOnly || event.defaultPrevented) event.stopPropagation();
      }}
    />
  );
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-lq=""
      data-slot="input-otp-group"
      className={cn("flex min-w-0 items-center gap-2", className)}
      {...props}
    />
  );
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number;
}) {
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, placeholderChar, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

  return (
    <div
      data-lq=""
      data-slot="input-otp-slot"
      aria-hidden="true"
      data-active={isActive}
      className={cn(
        "relative flex h-10 w-10 min-w-0 shrink items-center justify-center rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] text-sm font-semibold tabular-nums text-[var(--lg-foreground)] [box-shadow:inset_0_1px_2px_var(--lq-edge-shadow)] outline-none transition-[background-color,border-color,box-shadow] duration-[var(--lq-duration)] motion-reduce:transition-none data-[active=true]:z-10 data-[active=true]:border-[color:var(--lg-focus)] data-[active=true]:outline-1 data-[active=true]:outline-solid data-[active=true]:outline-[color:var(--lg-focus)]",
        isActive
          ? "bg-[var(--lq-selected)]"
          : char
            ? "bg-[var(--lg-surface)]"
            : "bg-[var(--lq-inset)]",
        className,
      )}
      {...props}
    >
      {char ??
        (placeholderChar && <span className="text-[var(--lg-muted)]">{placeholderChar}</span>)}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-pulse bg-current motion-reduce:animate-none" />
        </div>
      )}
    </div>
  );
}

function InputOTPSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-lq=""
      data-slot="input-otp-separator"
      aria-hidden="true"
      className={cn("flex items-center px-0.5 text-[var(--lg-muted)]", className)}
      role="separator"
      {...props}
    >
      <span aria-hidden="true">•</span>
    </div>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
