"use client";

import { useGlassPortal } from "./glass-theme";
import { Glass } from "glisse";
import { createContext, useContext, useState } from "react";
import { Popover as Primitive } from "@base-ui/react/popover";
import { useDirection } from "@base-ui/react/direction-provider";
import { mergeClassName } from "./component-utils";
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
const PopoverTrigger = Primitive.Trigger;
const PopoverClose = Primitive.Close;

type PopoverContentProps = Primitive.Popup.Props &
  Pick<Primitive.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset">;

function PopoverContent({ className, side = "bottom", align = "center", sideOffset = 10, alignOffset = 0, ...props }: PopoverContentProps) {
  const direction = useDirection();
  const ready = useContext(FirstOpenComplete);
  return (
    <Primitive.Portal container={useGlassPortal()}>
      <Primitive.Positioner dir={direction} side={side} align={align} sideOffset={sideOffset} alignOffset={alignOffset} className="z-50 outline-none">
        <Primitive.Popup dir={direction}
          data-lq="" data-lq-overlay="" data-glisse-refraction={ready ? undefined : "off"} render={<Glass />} data-slot="popover-content"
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
