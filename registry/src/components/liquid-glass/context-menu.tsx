"use client";

import { Glass } from "glisse";

import { useGlassPortal } from "./glass-theme";
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { DirectionProvider, useDirection } from "@base-ui/react/direction-provider";
import { createContext, useContext, useRef, useState, type RefObject } from "react";

import { cn } from "./component-utils";
import { tactilePress } from "./tactile-press";
import "./glass-overlay.css";

type ContextMenuRootProps = ContextMenuPrimitive.Root.Props & {
  dir?: "ltr" | "rtl";
};

type ContextMenuContentProps = ContextMenuPrimitive.Popup.Props &
  Pick<
    ContextMenuPrimitive.Positioner.Props,
    | "align"
    | "alignOffset"
    | "arrowPadding"
    | "collisionAvoidance"
    | "collisionBoundary"
    | "collisionPadding"
    | "disableAnchorTracking"
    | "positionMethod"
    | "side"
    | "sideOffset"
    | "sticky"
  >;

const EscapeFocusContext = createContext<RefObject<HTMLElement | null> | undefined>(undefined);

function ContextMenu({ dir, onOpenChange, onOpenChangeComplete, ...props }: ContextMenuRootProps) {
  const trigger = useRef<HTMLElement | null>(null);
  const [restoreEscapeFocus, setRestoreEscapeFocus] = useState(false);

  const menu = (
    <EscapeFocusContext.Provider value={restoreEscapeFocus ? trigger : undefined}>
      <ContextMenuPrimitive.Root
        {...props}
        onOpenChange={(open, details) => {
          onOpenChange?.(open, details);
          if (details.isCanceled) return;

          if (open) {
            const target = details.event.target;
            trigger.current =
              target instanceof Element
                ? target.closest<HTMLElement>('[data-slot="context-menu-trigger"]')
                : null;
            setRestoreEscapeFocus(false);
          } else if (details.reason === "escape-key") {
            const target = trigger.current;
            // Touch opens on a virtual anchor and can leave the document body focused.
            const doc = target?.ownerDocument;
            if (
              target?.isConnected &&
              (target.tabIndex >= 0 || target.hasAttribute("tabindex")) &&
              doc?.activeElement === doc?.body
            ) {
              setRestoreEscapeFocus(true);
            }
          }
        }}
        onOpenChangeComplete={(open) => {
          onOpenChangeComplete?.(open);
          if (!open) setRestoreEscapeFocus(false);
        }}
      />
    </EscapeFocusContext.Provider>
  );
  return dir ? <DirectionProvider direction={dir}>{menu}</DirectionProvider> : menu;
}

function ContextMenuPortal(props: ContextMenuPrimitive.Portal.Props) {
  return (
    <ContextMenuPrimitive.Portal
      container={useGlassPortal()}
      data-lq=""
      data-slot="context-menu-portal"
      {...props}
    />
  );
}

function ContextMenuTrigger({
  className,
  onKeyDown,
  ...props
}: ContextMenuPrimitive.Trigger.Props) {
  return (
    <ContextMenuPrimitive.Trigger
      data-lq=""
      data-slot="context-menu-trigger"
      {...props}
      {...tactilePress(props)}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (
          event.key !== "F10" ||
          !event.shiftKey ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.defaultPrevented ||
          event.baseUIHandlerPrevented ||
          event.target !== event.currentTarget
        )
          return;

        // Some browsers do not emit contextmenu for Shift+F10. Let the primitive handle opening.
        const target = event.currentTarget;
        const { left, top, width, height } = target.getBoundingClientRect();
        const menuEvent = new MouseEvent("contextmenu", {
          bubbles: true,
          cancelable: true,
          button: 2,
          clientX: left + width / 2,
          clientY: top + height / 2,
        });
        if (!target.dispatchEvent(menuEvent)) event.preventDefault();
      }}
      className={(state) =>
        cn(
          "select-none outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--lg-focus)]",
          typeof className === "function" ? className(state) : className,
        )
      }
    />
  );
}

function ContextMenuContent({
  align = "start",
  alignOffset = 4,
  arrowPadding = 0,
  children,
  className,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding = 8,
  disableAnchorTracking,
  finalFocus,
  positionMethod,
  side = "inline-end",
  sideOffset = 4,
  sticky,
  ...props
}: ContextMenuContentProps) {
  const direction = useDirection();
  const escapeFocus = useContext(EscapeFocusContext);
  return (
    <ContextMenuPortal>
      <ContextMenuPrimitive.Positioner
        dir={direction}
        align={align}
        alignOffset={alignOffset}
        arrowPadding={arrowPadding}
        collisionAvoidance={collisionAvoidance}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        disableAnchorTracking={disableAnchorTracking}
        positionMethod={positionMethod}
        side={side}
        sideOffset={sideOffset}
        sticky={sticky}
        className="isolate z-50 outline-none"
      >
        <ContextMenuPrimitive.Popup
          dir={direction}
          data-lq=""
          data-lq-overlay=""
          data-slot="context-menu-content"
          render={<Glass />}
          finalFocus={finalFocus ?? escapeFocus}
          {...props}
          className={(state) =>
            cn(
              "max-h-[var(--available-height)] max-w-[min(24rem,var(--available-width))] min-w-40 overflow-x-hidden overflow-y-auto overscroll-contain rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-1.5 text-[var(--lg-foreground)] [box-shadow:var(--lg-shadow)] outline-none",
              typeof className === "function" ? className(state) : className,
            )
          }
        >
          {children}
        </ContextMenuPrimitive.Popup>
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPortal>
  );
}

function ContextMenuGroup(props: ContextMenuPrimitive.Group.Props) {
  return <ContextMenuPrimitive.Group data-lq="" data-slot="context-menu-group" {...props} />;
}

function ContextMenuLabel({
  className,
  inset,
  ...props
}: ContextMenuPrimitive.GroupLabel.Props & { inset?: boolean }) {
  return (
    <ContextMenuPrimitive.GroupLabel
      data-lq=""
      data-slot="context-menu-label"
      data-inset={inset}
      {...props}
      className={(state) =>
        cn(
          "px-2.5 py-1.5 text-xs font-semibold text-[var(--lg-muted)] data-[inset=true]:ps-8",
          typeof className === "function" ? className(state) : className,
        )
      }
    />
  );
}

function ContextMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: ContextMenuPrimitive.Item.Props & {
  inset?: boolean;
  variant?: "default" | "destructive";
}) {
  return (
    <ContextMenuPrimitive.Item
      data-lq=""
      data-lq-option=""
      data-slot="context-menu-item"
      data-inset={inset}
      data-variant={variant}
      {...props}
      {...tactilePress(props)}
      className={(state) =>
        cn(
          "relative flex min-h-10 min-w-0 [overflow-wrap:anywhere] cursor-default items-center gap-2 rounded-[var(--lq-small-radius)] px-2.5 py-2 text-sm outline-none select-none data-[inset=true]:ps-8 data-[variant=destructive]:text-[var(--lg-danger)] data-disabled:pointer-events-none data-disabled:opacity-50",
          typeof className === "function" ? className(state) : className,
        )
      }
    />
  );
}

function ContextMenuSub(props: ContextMenuPrimitive.SubmenuRoot.Props) {
  return (
    <EscapeFocusContext.Provider value={undefined}>
      <ContextMenuPrimitive.SubmenuRoot data-lq="" data-slot="context-menu-sub" {...props} />
    </EscapeFocusContext.Provider>
  );
}

function ContextMenuSubTrigger({
  className,
  children,
  inset,
  ...props
}: ContextMenuPrimitive.SubmenuTrigger.Props & { inset?: boolean }) {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      data-lq=""
      data-lq-option=""
      data-slot="context-menu-sub-trigger"
      data-inset={inset}
      {...props}
      {...tactilePress(props)}
      className={(state) =>
        cn(
          "flex min-h-10 min-w-0 [overflow-wrap:anywhere] cursor-default items-center gap-2 rounded-[var(--lq-small-radius)] px-2.5 py-2 text-sm outline-none select-none data-[inset=true]:ps-8",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      {children}
      <svg
        aria-hidden="true"
        className="ms-auto size-4 shrink-0 text-[var(--lg-muted)] rtl:rotate-180"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m9 5 7 7-7 7" />
      </svg>
    </ContextMenuPrimitive.SubmenuTrigger>
  );
}

function ContextMenuSubContent({ className, ...props }: ContextMenuContentProps) {
  return (
    <ContextMenuContent
      data-lq=""
      data-slot="context-menu-sub-content"
      sideOffset={8}
      {...props}
      className={(state) => cn(typeof className === "function" ? className(state) : className)}
    />
  );
}

function ContextMenuCheckboxItem({
  className,
  children,
  closeOnClick = true,
  ...props
}: ContextMenuPrimitive.CheckboxItem.Props) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-lq=""
      data-lq-option=""
      data-slot="context-menu-checkbox-item"
      closeOnClick={closeOnClick}
      {...props}
      {...tactilePress(props)}
      className={(state) =>
        cn(
          "relative flex min-h-10 min-w-0 [overflow-wrap:anywhere] cursor-default items-center gap-2 rounded-[var(--lq-small-radius)] py-2 pe-2.5 ps-8 text-sm outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      <span className="pointer-events-none absolute start-2.5 grid size-4 place-items-center text-[var(--lg-accent)]">
        <ContextMenuPrimitive.CheckboxItemIndicator>
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
        </ContextMenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  );
}

function ContextMenuRadioGroup(props: ContextMenuPrimitive.RadioGroup.Props) {
  return (
    <ContextMenuPrimitive.RadioGroup data-lq="" data-slot="context-menu-radio-group" {...props} />
  );
}

function ContextMenuRadioItem({
  className,
  children,
  closeOnClick = true,
  ...props
}: ContextMenuPrimitive.RadioItem.Props) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-lq=""
      data-lq-option=""
      data-slot="context-menu-radio-item"
      closeOnClick={closeOnClick}
      {...props}
      {...tactilePress(props)}
      className={(state) =>
        cn(
          "relative flex min-h-10 min-w-0 [overflow-wrap:anywhere] cursor-default items-center gap-2 rounded-[var(--lq-small-radius)] py-2 pe-2.5 ps-8 text-sm outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      <span className="pointer-events-none absolute start-2.5 grid size-4 place-items-center text-[var(--lg-accent)]">
        <ContextMenuPrimitive.RadioItemIndicator>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="12" r="4" />
          </svg>
        </ContextMenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  );
}

function ContextMenuSeparator({ className, ...props }: ContextMenuPrimitive.Separator.Props) {
  return (
    <ContextMenuPrimitive.Separator
      data-lq=""
      data-slot="context-menu-separator"
      {...props}
      className={(state) =>
        cn(
          "-mx-1 my-1 h-px bg-[var(--lg-border)]",
          typeof className === "function" ? className(state) : className,
        )
      }
    />
  );
}

function ContextMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-lq=""
      data-slot="context-menu-shortcut"
      className={cn("ms-auto text-xs tracking-widest text-[var(--lg-muted)]", className)}
      {...props}
    />
  );
}

export {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuPortal,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
};
