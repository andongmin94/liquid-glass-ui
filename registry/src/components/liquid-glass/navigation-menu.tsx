"use client";

import { useGlassPortal } from "./glass-theme";
import { Glass } from "glisse";
import { NavigationMenu as Primitive } from "@base-ui/react/navigation-menu";
import { useDirection } from "@base-ui/react/direction-provider";
import "./navigation-menu.css";
import { mergeClassName } from "./component-utils";
import "./glass-overlay.css";
import { tactilePress } from "./tactile-press";

function NavigationMenu<Value = any>({ className, ...props }: Primitive.Root.Props<Value>) {
  return (
    <Primitive.Root
      data-lq=""
      data-slot="navigation-menu"
      className={mergeClassName<Primitive.Root.State>(
        "relative isolate w-fit max-w-full",
        className,
      )}
      {...props}
    />
  );
}
function NavigationMenuList({ className, ...props }: Primitive.List.Props) {
  return (
    <Primitive.List
      data-lq=""
      data-slot="navigation-menu-list"
      className={mergeClassName<Primitive.List.State>(
        "lq-navigation-rail m-0 flex list-none flex-wrap items-center gap-1 rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] p-1",
        className,
      )}
      {...props}
    />
  );
}
const NavigationMenuItem = Primitive.Item;
function NavigationMenuTrigger({ className, children, ...props }: Primitive.Trigger.Props) {
  return (
    <Primitive.Trigger
      data-lq=""
      data-slot="navigation-menu-trigger"
      className={mergeClassName<Primitive.Trigger.State>(
        "group inline-flex min-h-10 items-center justify-center gap-2 rounded-[var(--lg-radius)] px-3.5 py-2 text-sm font-semibold text-[var(--lg-foreground)] outline-none transition-[background-color,box-shadow] duration-[var(--lq-duration)] motion-reduce:transition-none hover:bg-[var(--lq-soft)] focus-visible:ring-2 focus-visible:ring-[var(--lg-focus)] data-[popup-open]:bg-[var(--lq-selected)] data-[popup-open]:text-[var(--lg-accent)] data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
      {...tactilePress(props)}
    >
      {children}
      <Primitive.Icon className="transition-transform duration-[var(--lq-duration)] motion-reduce:transition-none group-data-[popup-open]:rotate-180">
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </Primitive.Icon>
    </Primitive.Trigger>
  );
}
function NavigationMenuContent({ className, ...props }: Primitive.Content.Props) {
  return (
    <Primitive.Content
      data-lq=""
      data-slot="navigation-menu-content"
      className={mergeClassName<Primitive.Content.State>(
        "grid w-80 min-w-0 max-w-[calc(100vw-2rem)] grid-cols-[minmax(0,1fr)] gap-1 p-2 [overflow-wrap:anywhere]",
        className,
      )}
      {...props}
    />
  );
}
function NavigationMenuLink({ className, ...props }: Primitive.Link.Props) {
  return (
    <Primitive.Link
      data-lq=""
      data-slot="navigation-menu-link"
      className={mergeClassName<Primitive.Link.State>(
        "block rounded-[var(--lg-radius)] px-3 py-2.5 text-sm leading-relaxed text-[var(--lg-foreground)] no-underline outline-none transition-[background-color,box-shadow] duration-[var(--lq-duration)] motion-reduce:transition-none hover:bg-[var(--lq-soft)] focus-visible:ring-2 focus-visible:ring-[var(--lg-focus)] data-active:bg-[var(--lq-selected)] data-active:font-semibold data-active:[box-shadow:var(--lq-inset-shadow)]",
        className,
      )}
      {...props}
      {...tactilePress(props)}
    />
  );
}
type NavigationMenuViewportProps = Primitive.Popup.Props &
  Pick<Primitive.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset">;
function NavigationMenuViewport({
  className,
  side = "bottom",
  align = "start",
  sideOffset = 8,
  alignOffset = 0,
  ...props
}: NavigationMenuViewportProps) {
  const direction = useDirection();
  return (
    <Primitive.Portal container={useGlassPortal()}>
      <Primitive.Positioner
        dir={direction}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={16}
        className="z-50 h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[calc(100vw-2rem)] outline-none"
      >
        <Primitive.Popup
          dir={direction}
          data-lq=""
          render={<Glass />}
          data-lq-overlay=""
          data-slot="navigation-menu-popup"
          className={mergeClassName<Primitive.Popup.State>(
            "h-[var(--popup-height)] w-[var(--popup-width)] max-h-[var(--available-height)] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] text-[var(--lg-foreground)] [box-shadow:var(--lg-shadow)] outline-none",
            className,
          )}
          {...props}
        >
          <Primitive.Viewport />
        </Primitive.Popup>
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuViewport,
};
export type { NavigationMenuViewportProps };
