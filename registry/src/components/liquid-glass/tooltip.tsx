"use client";

import { useGlassPortal } from "./glass-theme";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { useDirection } from "@base-ui/react/direction-provider";

import { mergeClassName } from "./component-utils";
import "./glass-overlay.css";
import { tactilePress } from "./tactile-press";

function TooltipProvider({ delay = 250, ...props }: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider data-lq="" data-slot="tooltip-provider" delay={delay} {...props} />
  );
}

function Tooltip<Payload>(props: TooltipPrimitive.Root.Props<Payload>) {
  return <TooltipPrimitive.Root data-lq="" data-slot="tooltip" {...props} />;
}

function TooltipTrigger<Payload>(props: TooltipPrimitive.Trigger.Props<Payload>) {
  return (
    <TooltipPrimitive.Trigger
      data-lq=""
      data-slot="tooltip-trigger"
      {...props}
      {...tactilePress(props)}
    />
  );
}

type TooltipPositionerProps = Pick<
  TooltipPrimitive.Positioner.Props,
  "align" | "alignOffset" | "side" | "sideOffset" | "collisionPadding"
>;

function TooltipContent({
  className,
  align = "center",
  alignOffset = 0,
  collisionPadding,
  side = "top",
  sideOffset = 8,
  ...props
}: TooltipPrimitive.Popup.Props & TooltipPositionerProps) {
  const direction = useDirection();
  return (
    <TooltipPrimitive.Portal container={useGlassPortal()}>
      <TooltipPrimitive.Positioner
        dir={direction}
        align={align}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        className="isolate z-50 outline-none"
        side={side}
        sideOffset={sideOffset}
      >
        <TooltipPrimitive.Popup
          dir={direction}
          role="tooltip"
          data-lq=""
          data-lq-overlay=""
          data-slot="tooltip-content"
          className={mergeClassName<TooltipPrimitive.Popup.State>(
            "w-max max-w-[min(16rem,var(--available-width))] [overflow-wrap:anywhere] rounded-[var(--lq-small-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] px-3 py-2 text-xs font-medium text-[var(--lg-foreground)] [box-shadow:var(--lg-shadow)]",
            className,
          )}
          {...props}
        />
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
