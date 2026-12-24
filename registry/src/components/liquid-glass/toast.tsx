"use client";

import { useGlassPortal } from "./glass-theme";
import { useDirection } from "@base-ui/react/direction-provider";
import { Toast as Primitive } from "@base-ui/react/toast";
import { cn } from "./component-utils";
import "./notification-materials.css";

const ToastProvider = Primitive.Provider;
const useToast = Primitive.useToastManager;
const createToastManager = Primitive.createToastManager;
type ToasterProps = { className?: string; label?: string; closeLabel?: string };

function Toaster({
  className,
  label = "Notifications",
  closeLabel = "Dismiss notification",
}: ToasterProps) {
  const direction = useDirection();
  const { toasts } = useToast();
  return (
    <Primitive.Portal container={useGlassPortal()}>
      <Primitive.Viewport
        dir={direction}
        aria-label={label}
        className={cn(
          "fixed end-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[100] flex w-96 max-w-[calc(100vw-2rem)] flex-col gap-3 outline-none",
          className,
        )}
      >
        {toasts.map((toast) => (
          <Primitive.Root
            key={toast.id}
            toast={toast}
            data-lq=""
            data-slot="toast"
            data-kind={toast.type}
            swipeDirection={direction === "rtl" ? "left" : "right"}
            className="relative rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] p-4 text-[var(--lg-foreground)] outline-none transition-[opacity,transform,translate] duration-[var(--lq-duration)] ease-out motion-reduce:transition-none data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 motion-safe:data-[starting-style]:translate-y-1.5 data-[swiping]:duration-0 data-[limited]:hidden data-[kind=error]:border-[var(--lg-danger)] data-[kind=success]:border-[var(--lq-success)] [transform:translateX(var(--toast-swipe-movement-x,0px))]"
          >
            <Primitive.Content className="grid grid-cols-[1fr_auto] items-start gap-3">
              <div className="grid min-w-0 gap-1">
                <Primitive.Title className="text-sm font-semibold leading-relaxed [overflow-wrap:anywhere]" />
                <Primitive.Description className="text-sm leading-relaxed text-[var(--lg-muted)] [overflow-wrap:anywhere]" />
                {toast.actionProps && (
                  <Primitive.Action className="mt-2 w-fit rounded-[var(--lg-radius)] border border-transparent bg-[var(--lg-surface)] px-3 py-2 text-sm font-semibold [box-shadow:var(--lq-control-shadow)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--lg-focus)] active:[box-shadow:var(--lq-inset-shadow)]" />
                )}
              </div>
              <Primitive.Close
                aria-label={closeLabel}
                aria-hidden={false}
                className="grid size-9 place-items-center rounded-[var(--lg-radius)] text-lg text-[var(--lg-foreground)] outline-none hover:bg-[var(--lq-soft)] active:bg-[var(--lq-selected)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-1 focus-visible:outline-[var(--lg-focus)]"
              >
                <svg
                  aria-hidden="true"
                  className="size-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </Primitive.Close>
            </Primitive.Content>
          </Primitive.Root>
        ))}
      </Primitive.Viewport>
    </Primitive.Portal>
  );
}

export { ToastProvider, Toaster, useToast, createToastManager };
export type { ToasterProps };
