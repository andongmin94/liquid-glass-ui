"use client";

import { useFormReset } from "./use-form-reset";

import { useGlassPortal } from "./glass-theme";
import { DirectionProvider, useDirection } from "@base-ui/react/direction-provider";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import type * as React from "react";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react";

import { Button as GlassButton, Glass } from "glisse";
import { cn } from "./component-utils";
import { tactilePress } from "./tactile-press";
import "./glass-overlay.css";

type SelectProps = SelectPrimitive.Root.Props<string> & {
  dir?: "ltr" | "rtl";
};

type SelectContentProps = SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    | "align"
    | "alignItemWithTrigger"
    | "alignOffset"
    | "anchor"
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

function Select({ dir, ...props }: SelectProps) {
  const reset = useFormReset<HTMLInputElement>(
    props.value !== undefined,
    props.inputRef,
    props.form,
  );
  const root = <SelectPrimitive.Root key={reset.key} {...props} inputRef={reset.ref} />;

  return dir === undefined ? root : <DirectionProvider direction={dir}>{root}</DirectionProvider>;
}

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-lq=""
      data-slot="select-group"
      {...props}
      className={(state) =>
        cn("scroll-my-1 p-1", typeof className === "function" ? className(state) : className)
      }
    />
  );
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-lq=""
      data-slot="select-value"
      {...props}
      className={(state) =>
        cn(
          "min-w-0 flex-1 truncate text-start",
          typeof className === "function" ? className(state) : className,
        )
      }
    />
  );
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default";
}) {
  return (
    <SelectPrimitive.Trigger
      data-lq=""
      data-slot="select-trigger"
      render={<GlassButton />}
      data-size={size}
      {...props}
      {...tactilePress(props)}
      className={(state) =>
        cn(
          "flex h-10 w-full min-w-0 items-center justify-between gap-2 rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] px-3 py-2 text-sm font-medium text-[var(--lg-foreground)] select-none disabled:cursor-not-allowed disabled:opacity-50 data-[size=sm]:h-9 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            data-slot="select-icon"
            className="pointer-events-none size-4 opacity-70"
          />
        }
      />
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  align = "start",
  alignItemWithTrigger = false,
  alignOffset = 0,
  anchor,
  arrowPadding = 0,
  children,
  className,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding = 12,
  disableAnchorTracking,
  positionMethod,
  side = "bottom",
  sideOffset = 4,
  sticky,
  ...props
}: SelectContentProps) {
  const direction = useDirection();

  return (
    <SelectPrimitive.Portal container={useGlassPortal()}>
      <SelectPrimitive.Positioner
        dir={direction}
        anchor={anchor}
        arrowPadding={arrowPadding}
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        collisionAvoidance={collisionAvoidance}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        disableAnchorTracking={disableAnchorTracking}
        positionMethod={positionMethod}
        sticky={sticky}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          dir={direction}
          data-lq=""
          data-lq-overlay=""
          data-slot="select-content"
          render={<Glass />}
          data-align-trigger={alignItemWithTrigger}
          {...props}
          className={(state) =>
            cn(
              "relative isolate z-50 flex max-h-[min(24rem,var(--available-height))] max-w-[min(calc(100vw-1.5rem),var(--available-width))] w-[var(--anchor-width)] min-w-[min(8rem,var(--available-width))] flex-col overflow-hidden rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-1 text-sm font-medium text-[var(--lg-foreground)]",
              typeof className === "function" ? className(state) : className,
            )
          }
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {children}
          </SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-lq=""
      data-slot="select-label"
      {...props}
      className={(state) =>
        cn(
          "border border-transparent py-1.5 ps-2 pe-8 text-sm font-medium text-[var(--lg-muted)]",
          typeof className === "function" ? className(state) : className,
        )
      }
    />
  );
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-lq=""
      data-lq-option=""
      data-slot="select-item"
      {...props}
      {...tactilePress(props, { spot: true })}
      className={(state) =>
        cn(
          "relative flex min-h-10 w-full cursor-default items-center gap-2 rounded-[var(--lq-small-radius)] border border-transparent py-1.5 ps-2 pe-8 text-sm font-medium outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      <SelectPrimitive.ItemText className="flex min-w-0 flex-1 gap-2 [overflow-wrap:anywhere]">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute end-2 flex size-4 items-center justify-center text-[var(--lg-accent)]" />
        }
      >
        <CheckIcon className="pointer-events-none" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-lq=""
      data-slot="select-separator"
      {...props}
      className={(state) =>
        cn(
          "pointer-events-none -mx-1 my-1 h-px bg-[var(--lg-border)]",
          typeof className === "function" ? className(state) : className,
        )
      }
    />
  );
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-lq=""
      data-slot="select-scroll-up-button"
      {...props}
      className={(state) =>
        cn(
          "top-0 z-10 flex w-full cursor-default items-center justify-center bg-[var(--lg-surface)] py-1 [&_svg:not([class*='size-'])]:size-4",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-lq=""
      data-slot="select-scroll-down-button"
      {...props}
      className={(state) =>
        cn(
          "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-[var(--lg-surface)] py-1 [&_svg:not([class*='size-'])]:size-4",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownArrow>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};

function NativeSelect({
  className,
  children,
  multiple,
  size,
  ...props
}: React.ComponentProps<"select">) {
  const listbox = Boolean(multiple || (size !== undefined && size > 1));
  return (
    <select
      data-lq=""
      data-slot="native-select"
      multiple={multiple}
      size={size}
      className={cn(
        "w-full min-w-0 appearance-auto rounded-[var(--lg-radius)] border border-transparent bg-[var(--lg-surface)] text-sm font-normal tracking-normal text-[var(--lg-foreground)] shadow-[var(--lq-inset-shadow)] outline-hidden transition-[box-shadow,border-color] duration-[var(--lq-duration)] motion-reduce:transition-none focus-visible:border-[var(--lg-focus)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--lg-focus)] disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:border-[color:var(--lg-border)] aria-invalid:border-[var(--lg-danger)] aria-invalid:focus-visible:outline-[color:var(--lg-danger)]",
        listbox
          ? "min-h-24 px-3 py-2 disabled:[background-image:none]"
          : "h-10 py-2 ps-3 pe-10 forced-colors:appearance-auto forced-colors:[background-image:none]",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
function NativeSelectGroup(props: React.ComponentProps<"optgroup">) {
  return <optgroup data-lq="" data-slot="native-select-group" {...props} />;
}
function NativeSelectOption(props: React.ComponentProps<"option">) {
  return <option data-lq="" data-slot="native-select-option" {...props} />;
}
export { NativeSelect, NativeSelectGroup, NativeSelectOption };
