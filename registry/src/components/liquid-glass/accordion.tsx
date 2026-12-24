"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";

import { mergeClassName } from "./component-utils";

function Accordion<Value = any>({ className, ...props }: AccordionPrimitive.Root.Props<Value>) {
  return (
    <AccordionPrimitive.Root
      data-lq=""
      data-slot="accordion"
      className={mergeClassName<AccordionPrimitive.Root.State<Value>>(
        "flex w-full flex-col",
        className,
      )}
      {...props}
    />
  );
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-lq=""
      data-slot="accordion-item"
      className={mergeClassName<AccordionPrimitive.Item.State>(
        "mb-2 overflow-hidden rounded-[var(--lg-radius)] border border-[color:var(--lq-glass-edge)] bg-[var(--lg-surface)] data-[open]:rounded-[var(--lq-panel-radius)] data-[open]:[box-shadow:var(--lq-control-shadow)] last:mb-0",
        className,
      )}
      {...props}
    />
  );
}

function AccordionTrigger({ className, children, ...props }: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex rounded-[inherit]">
      <AccordionPrimitive.Trigger
        data-lq=""
        data-slot="accordion-trigger"
        className={mergeClassName<AccordionPrimitive.Trigger.State>(
          "group/accordion-trigger flex min-w-0 flex-1 items-center justify-between gap-4 rounded-[inherit] px-4 py-3.5 text-left text-sm font-semibold text-[var(--lg-foreground)] outline-none [overflow-wrap:anywhere] transition-[color,background-color,box-shadow] duration-[var(--lq-duration)] motion-reduce:transition-none hover:bg-[var(--lq-soft)] aria-expanded:text-[var(--lg-accent)] active:bg-[var(--lq-selected)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--lg-focus)] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="accordion-indicator pointer-events-none size-4 shrink-0 text-[var(--lg-accent)]"
        >
          <path d="M5 12h14" />
          <path
            data-lq=""
            data-slot="disclosure-stem"
            d="M12 5v14"
            className="origin-center transition-[scale] duration-[var(--lq-duration)] motion-reduce:transition-none group-aria-expanded/accordion-trigger:scale-y-0"
          />
        </svg>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({ className, children, ...props }: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-lq=""
      data-slot="accordion-content"
      className={mergeClassName<AccordionPrimitive.Panel.State>(
        "h-[var(--accordion-panel-height)] overflow-hidden text-sm text-[var(--lg-muted)] transition-[height] duration-[var(--lq-duration)] motion-reduce:transition-none ease-out data-[ending-style]:h-0 data-[starting-style]:h-0",
        className,
      )}
      {...props}
    >
      <div className="px-4 pt-0 pb-4 leading-relaxed">{children}</div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
