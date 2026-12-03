"use client";

import { Button } from "./button";
import { useGlassPortal } from "./glass-theme";
import { Glass } from "glisse";
import { createContext, useContext, useState, type ComponentPropsWithRef } from "react";
import { Popover as Primitive } from "@base-ui/react/popover";
import { useDirection } from "@base-ui/react/direction-provider";
import { mergeClassName } from "./component-utils";
import { fitPopoverSheen } from "./popover-sheen";
import "./glass-overlay.css";

const FirstOpenComplete = createContext(true);

function Popover<Payload = unknown>({ onOpenChangeComplete, ...props }: Primitive.Root.Props<Payload>) {
  const [hasOpened, setHasOpened] = useState(false);
  function handleOpenChangeComplete(open: boolean) {
    // Fit the first lens at rest. Its cached map is available on subsequent opens.
    if (open) setHasOpened(true);
    onOpenChangeComplete?.(open);
  }
  return (
    <FirstOpenComplete.Provider value={hasOpened}>
      <Primitive.Root {...props} onOpenChangeComplete={handleOpenChangeComplete} />
    </FirstOpenComplete.Provider>
  );
}

// The anchor keeps its fitted lens still while its label responds to a press.
function renderAnchor({ children, ...props }: ComponentPropsWithRef<"button">) {
  return (
    <button {...props}>
      <Glass data-lq="" data-lq-anchor-lens="" aria-hidden="true" />
      {children}
    </button>
  );
}

const PopoverTrigger: typeof Primitive.Trigger = ({ render, ...props }) => (
  <Primitive.Trigger data-lq-popover-trigger="" render={render ?? <Button render={renderAnchor} />} {...props} />
);
const PopoverClose = Primitive.Close;

type PopoverContentProps = Primitive.Popup.Props &
  Pick<Primitive.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset">
  & Pick<Primitive.Portal.Props, "keepMounted">;

function PopoverContent({ className, style, render, side = "bottom", align = "center", sideOffset = 10, alignOffset = 0, keepMounted, ...props }: PopoverContentProps) {
  const direction = useDirection();
  const ready = useContext(FirstOpenComplete);
  // Custom radii, paint and render elements belong to the caller's own surface.
  const separateLens = className == null && style == null && render == null;
  return (
    <Primitive.Portal container={useGlassPortal()} keepMounted={keepMounted}>
      <Primitive.Positioner dir={direction} side={side} align={align} sideOffset={sideOffset} alignOffset={alignOffset} className="z-50 outline-none">
        {separateLens && <Glass ref={fitPopoverSheen} aria-hidden="true" data-lq="" data-lq-popover-lens="" data-glisse-refraction={ready ? undefined : "off"} />}
        <Primitive.Popup dir={direction}
          data-lq="" data-lq-overlay="" data-slot="popover-content" data-lq-separate-lens={separateLens ? "" : undefined}
          data-glisse-refraction={separateLens || !ready ? "off" : undefined}
          render={separateLens ? undefined : render ?? <Glass />} style={style}
          className={mergeClassName<Primitive.Popup.State>(
            "grid w-80 min-w-0 max-w-[min(calc(100vw-2rem),var(--available-width))] max-h-[var(--available-height)] gap-3 grid-cols-[minmax(0,1fr)] [overflow-wrap:anywhere] overflow-y-auto rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-5 text-sm text-[var(--lg-foreground)] outline-none",
            className,
          )}
          {...props}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}

function PopoverTitle({ className, ...props }: Primitive.Title.Props) {
  return <Primitive.Title data-lq="" data-slot="popover-title" className={mergeClassName<Primitive.Title.State>("font-semibold tracking-tight text-[var(--lg-foreground)]", className)} {...props} />;
}
function PopoverDescription({ className, ...props }: Primitive.Description.Props) {
  return <Primitive.Description data-lq="" data-slot="popover-description" className={mergeClassName<Primitive.Description.State>("text-sm leading-relaxed text-[var(--lg-muted)]", className)} {...props} />;
}

export { Popover, PopoverTrigger, PopoverClose, PopoverContent, PopoverTitle, PopoverDescription };
export type { PopoverContentProps };
