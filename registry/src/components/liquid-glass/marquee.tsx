"use client";

import * as React from "react";
import { cn } from "./component-utils";

interface MarqueeProps extends Omit<React.ComponentProps<"div">, "children"> {
  items: readonly React.ReactNode[];
  duration?: number;
  defaultPaused?: boolean;
  label?: string;
  pauseLabel?: string;
  resumeLabel?: string;
}

function Marquee({
  items,
  duration = 24,
  defaultPaused = false,
  label = "Scrolling content",
  pauseLabel = "Pause animation",
  resumeLabel = "Resume animation",
  className,
  ...props
}: MarqueeProps) {
  const [paused, setPaused] = React.useState(defaultPaused);
  // Rich items may own IDs or form controls. Render them once and keep focus in view.
  const scroll = !items.some((item) => item !== null && typeof item === "object");
  const itemNodes = items.map((item, index) => (
    <span
      data-lq=""
      data-slot="marquee-item"
      className={cn(
        "rounded-[var(--lq-small-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] px-4 py-2 text-sm font-medium",
        scroll ? "shrink-0 whitespace-nowrap" : "min-w-0 max-w-full [overflow-wrap:anywhere]",
      )}
      key={index}
    >
      {item}
    </span>
  ));

  return (
    <div
      data-lq=""
      data-slot="marquee"
      role="group"
      aria-label={label}
      className={cn(
        "flex w-full min-w-0 items-center gap-3 rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-3",
        className,
      )}
      {...props}
    >
      {scroll ? (
        <>
          <style>{`
        @keyframes lq-marquee-scroll {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(var(--marquee-scroll-end), 0, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          [data-lq][data-slot="marquee-track"] { animation: none !important; transform: none !important; width: 100%; min-width: 0; }
          [data-lq][data-slot="marquee-items"] { width: 100%; min-width: 0; flex-wrap: wrap; padding-inline-end: 0; }
          [data-lq][data-slot="marquee-item"] { max-width: 100%; white-space: normal; overflow-wrap: anywhere; }
          [data-lq]:is([data-slot="marquee-copy"], [data-slot="marquee-toggle"]) { display: none !important; }
        }
      `}</style>
          <div
            data-lq=""
            data-slot="marquee-viewport"
            className="min-w-0 flex-1 overflow-hidden [container-type:inline-size]"
          >
            <div
              data-lq=""
              data-slot="marquee-track"
              className="flex w-max items-center will-change-transform [--marquee-scroll-end:-50%] rtl:[--marquee-scroll-end:50%]"
              style={{
                animation: `lq-marquee-scroll ${duration}s linear infinite`,
                animationPlayState: paused ? "paused" : "running",
              }}
            >
              <div
                data-lq=""
                data-slot="marquee-items"
                className="flex min-w-[100cqw] shrink-0 items-center justify-around gap-3 pe-3"
              >
                {itemNodes}
              </div>
              <div
                data-lq=""
                data-slot="marquee-copy"
                aria-hidden="true"
                inert
                className="flex min-w-[100cqw] shrink-0 items-center justify-around gap-3 pe-3"
              >
                {itemNodes}
              </div>
            </div>
          </div>
          <button
            type="button"
            data-lq=""
            data-slot="marquee-toggle"
            aria-label={paused ? resumeLabel : pauseLabel}
            onClick={() => setPaused((value) => !value)}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-[var(--lg-radius)] border border-transparent bg-[var(--lg-surface)] text-[var(--lg-foreground)] [box-shadow:var(--lq-control-shadow)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--lg-focus)] active:[box-shadow:var(--lq-inset-shadow)]"
          >
            <svg
              aria-hidden="true"
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={paused ? "m8 5 11 7-11 7Z" : "M8 5v14M16 5v14"} />
            </svg>
          </button>
        </>
      ) : (
        <div
          data-lq=""
          data-slot="marquee-items"
          className="flex min-w-0 flex-1 flex-wrap items-center gap-3"
        >
          {itemNodes}
        </div>
      )}
    </div>
  );
}

export { Marquee };
export type { MarqueeProps };
