"use client";

import { Toaster as Sonner, toast, type ToasterProps } from "sonner";
import { createPortal } from "react-dom";
import { cn } from "./component-utils";
import { useGlassPortal } from "./glass-theme";
import "./notification-materials.css";

function Toaster({ className, toastOptions, ...props }: ToasterProps) {
  const portal = useGlassPortal();
  const toaster = (
    <div data-lq="" data-slot="sonner">
      <Sonner
        {...props}
        className={cn("lq-sonner", className)}
        toastOptions={{
          ...toastOptions,
          unstyled: true,
          classNames: {
            toast:
              "flex w-full flex-wrap items-center gap-3 rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] p-4 text-sm text-[var(--lg-foreground)] [overflow-wrap:anywhere]",
            title: "font-semibold",
            description: "text-[var(--lg-muted)]",
            actionButton:
              "min-h-8 rounded-[var(--lg-radius)] bg-[var(--lg-accent)] px-2 py-1 text-[var(--lg-accent-foreground)] transition-[filter,box-shadow] duration-[var(--lq-duration)] motion-reduce:transition-none active:brightness-90 active:[box-shadow:var(--lq-inset-shadow)] focus-visible:outline-2 focus-visible:outline-[color:var(--lg-focus)]",
            cancelButton:
              "min-h-8 rounded-[var(--lg-radius)] bg-[var(--lq-inset)] px-2 py-1 transition-colors duration-[var(--lq-duration)] motion-reduce:transition-none active:bg-[var(--lq-selected)] focus-visible:outline-2 focus-visible:outline-[color:var(--lg-focus)]",
            ...toastOptions?.classNames,
          },
        }}
      />
    </div>
  );
  return portal ? createPortal(toaster, portal) : toaster;
}

export { Toaster, toast };
export type { ToasterProps };
