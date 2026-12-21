"use client";

import { Collapsible as Primitive } from "@base-ui/react/collapsible";
import { mergeClassName } from "./component-utils";

function Collapsible({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-lq=""
      data-slot="collapsible"
      className={mergeClassName<Primitive.Root.State>(
        "w-full min-w-0 rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-1",
        className,
      )}
      {...props}
    />
  );
}
function CollapsibleTrigger({ className, children, ...props }: Primitive.Trigger.Props) {
  return (
    <Primitive.Trigger
      data-lq=""
      data-slot="collapsible-trigger"
      className={mergeClassName<Primitive.Trigger.State>(
        "group/collapsible-trigger flex min-h-10 w-full min-w-0 items-center justify-between gap-3 rounded-[var(--lg-radius)] px-3 py-2 text-left text-sm font-semibold text-[var(--lg-foreground)] outline-none [overflow-wrap:anywhere] transition-[color,background-color,box-shadow] duration-[var(--lq-duration)] motion-reduce:transition-none hover:bg-[var(--lq-soft)] aria-expanded:bg-[var(--lq-soft)] aria-expanded:text-[var(--lg-accent)] active:bg-[var(--lq-selected)] active:shadow-[var(--lq-inset-shadow)] focus-visible:ring-2 focus-visible:ring-[var(--lg-focus)] data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
      <svg
        aria-hidden="true"
        className="pointer-events-none size-4 shrink-0 text-[var(--lg-accent)]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14" />
        <path
          data-lq=""
          data-slot="disclosure-stem"
          d="M12 5v14"
          className="origin-center transition-[scale] duration-[var(--lq-duration)] motion-reduce:transition-none group-aria-expanded/collapsible-trigger:scale-y-0"
        />
      </svg>
    </Primitive.Trigger>
  );
}
function CollapsibleContent({ className, ...props }: Primitive.Panel.Props) {
  return (
    <Primitive.Panel
      data-lq=""
      data-slot="collapsible-content"
      className={mergeClassName<Primitive.Panel.State>(
        "h-[var(--collapsible-panel-height)] overflow-hidden text-sm leading-relaxed text-[var(--lg-muted)] transition-[height] duration-[var(--lq-duration)] ease-out motion-reduce:transition-none data-[starting-style]:h-0 data-[ending-style]:h-0 [&>div]:px-3 [&>div]:pt-2 [&>div]:pb-3",
        className,
      )}
      {...props}
    />
  );
}
export { Collapsible, CollapsibleTrigger, CollapsibleContent };
