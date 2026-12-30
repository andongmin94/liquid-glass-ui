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

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { guardInputComposition } from "./input-composition";
import { Search } from "lucide-react";

import { cn } from "./component-utils";
import { tactilePress } from "./tactile-press";
import { GlassSurface } from "./glass-theme";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./dialog";
import "./command.css";

function Command({
  asChild,
  children,
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      asChild={asChild}
      data-lq=""
      data-slot="command"
      className={cn("lq-command flex h-full w-full min-w-0 flex-col overflow-hidden", className)}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <GlassSurface className="lq-command-glisse" aria-hidden />
          {children}
        </>
      )}
    </CommandPrimitive>
  );
}

function CommandDialog({
  title = "Command palette",
  description = "Search for a command to run.",
  children,
  className,
  trigger,
  showCloseButton = false,
  ...props
}: Omit<React.ComponentProps<typeof Dialog>, "children"> & {
  title?: string;
  description?: string;
  className?: string;
  trigger?: React.ReactNode;
  showCloseButton?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <Dialog {...props}>
      {trigger}
      <DialogContent
        className={cn("lq-command-dialog min-h-0 gap-0 overflow-hidden p-0", className)}
        showCloseButton={showCloseButton}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Command label={title} className={showCloseButton ? "lq-command-with-close" : undefined}>
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
}

// cmdk can publish the previous option id while a filtered list is committing.
// Keep the input linked to the option that cmdk actually selected.
function syncActiveOption(wrapper: HTMLDivElement | null) {
  const root = wrapper?.closest("[cmdk-root]");
  const input = wrapper?.querySelector("input");
  if (!root || !input) return;
  const sync = () => {
    const list = input.ownerDocument.getElementById(input.getAttribute("aria-controls") ?? "");
    const selected = list?.querySelector('[role="option"][aria-selected="true"]');
    const id = selected?.id ?? null;
    if (input.getAttribute("aria-activedescendant") === id) return;
    if (id) input.setAttribute("aria-activedescendant", id);
    else input.removeAttribute("aria-activedescendant");
  };
  sync();
  const observer = new MutationObserver(sync);
  observer.observe(root, {
    subtree: true,
    childList: true,
    attributeFilter: ["aria-selected", "aria-activedescendant"],
  });
  return () => observer.disconnect();
}

function CommandInput({
  className,
  "aria-label": ariaLabel,
  placeholder,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-lq=""
      ref={syncActiveOption}
      data-slot="command-input-wrapper"
      className="lq-command-field mx-3 mt-3 flex min-h-11 shrink-0 items-center gap-2.5 px-3"
    >
      <Search aria-hidden="true" className="size-4 shrink-0 text-[var(--lg-muted)]" />
      <CommandPrimitive.Input
        data-lq=""
        data-slot="command-input"
        aria-label={ariaLabel ?? placeholder ?? "Command search"}
        placeholder={placeholder}
        className={cn(
          "h-10 w-full min-w-0 bg-transparent text-base text-[var(--lg-foreground)] outline-none placeholder:text-[var(--lg-muted)] disabled:pointer-events-none disabled:opacity-50 sm:text-sm",
          className,
        )}
        {...props}
        onKeyDownCapture={(event) => {
          guardInputComposition(event);
          props.onKeyDownCapture?.(event);
        }}
      />
    </div>
  );
}

function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-lq=""
      data-slot="command-list"
      className={cn(
        "lq-command-list min-h-0 max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain p-2 outline-none",
        className,
      )}
      {...props}
    />
  );
}

function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-lq=""
      data-slot="command-empty"
      className={cn("px-3 py-8 text-center text-sm text-[var(--lg-muted)]", className)}
      {...props}
    />
  );
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-lq=""
      data-slot="command-group"
      className={cn(
        "overflow-hidden py-1 text-[var(--lg-foreground)] [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold",
        className,
      )}
      {...props}
    />
  );
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-lq=""
      data-slot="command-separator"
      aria-hidden="true"
      className={cn(
        "mx-2.5 my-0.5 h-px bg-[color-mix(in_srgb,var(--lg-border)_64%,transparent)]",
        className,
      )}
      {...props}
    />
  );
}

function CommandItem({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    // Re-register when availability changes so cmdk moves off a disabled selection.
    <CommandPrimitive.Item
      key={props.disabled ? "disabled" : "enabled"}
      data-lq=""
      data-slot="command-item"
      className={cn(
        "lq-command-item relative flex min-h-10 min-w-0 cursor-default items-center gap-2.5 px-2.5 py-1.5 text-sm outline-none select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",
        className,
      )}
      {...props}
      {...tactilePress(props, { spot: true })}
    />
  );
}

function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-lq=""
      data-slot="command-shortcut"
      className={cn("ms-auto shrink-0 text-xs text-[var(--lq-command-muted)]", className)}
      {...props}
    />
  );
}

export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
};
