"use client";

import { Glass } from "glisse";
import { useGlassPortal } from "./glass-theme";
import { PreviewCard as Primitive } from "@base-ui/react/preview-card";
import { useDirection } from "@base-ui/react/direction-provider";
import { mergeClassName } from "./component-utils";
import "./glass-overlay.css";
import { tactilePress } from "./tactile-press";

const HoverCard = Primitive.Root;
function HoverCardTrigger<Payload>(props: Primitive.Trigger.Props<Payload>) {
  return (
    <Primitive.Trigger
      data-lq=""
      data-slot="hover-card-trigger"
      {...props}
      {...tactilePress(props)}
    />
  );
}

type HoverCardContentProps = Primitive.Popup.Props &
  Pick<Primitive.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset">;

function HoverCardContent({
  className,
  side = "bottom",
  align = "center",
  sideOffset = 10,
  alignOffset = 0,
  ...props
}: HoverCardContentProps) {
  const direction = useDirection();
  return (
    <Primitive.Portal container={useGlassPortal()}>
      <Primitive.Positioner
        dir={direction}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        className="z-50 outline-none"
      >
        <Primitive.Popup
          dir={direction}
          data-lq=""
          render={<Glass />}
          data-lq-overlay=""
          data-slot="hover-card-content"
          className={mergeClassName<Primitive.Popup.State>(
            "grid w-80 min-w-0 max-w-[min(calc(100vw-2rem),var(--available-width))] max-h-[var(--available-height)] gap-3 grid-cols-[minmax(0,1fr)] [overflow-wrap:anywhere] overflow-y-auto rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-5 text-sm leading-relaxed text-[var(--lg-foreground)] [box-shadow:var(--lg-shadow)] outline-none",
            className,
          )}
          {...props}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };
export type { HoverCardContentProps };
