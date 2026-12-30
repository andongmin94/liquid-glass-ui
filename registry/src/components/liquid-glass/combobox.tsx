"use client";

import { guardInputComposition } from "./input-composition";
import { useFormReset } from "./use-form-reset";

import { useGlassPortal } from "./glass-theme";
import { Combobox as Primitive } from "@base-ui/react/combobox";
import { useDirection } from "@base-ui/react/direction-provider";
import { Glass } from "glisse";
import { ChevronDown, X } from "lucide-react";
import { mergeClassName } from "./component-utils";
import { tactilePress } from "./tactile-press";
import "./glass-overlay.css";

function Combobox<Value, Multiple extends boolean | undefined = false, Item = Value>(
  props: Primitive.Root.Props<Value, Multiple, Item>,
) {
  const reset = useFormReset<HTMLInputElement>(
    // A controlled search string does not control the submitted selection.
    props.value !== undefined,
    props.inputRef,
    props.form,
  );
  return (
    <Primitive.Root<Value, Multiple, Item>
      key={reset.key}
      {...props}
      inputRef={reset.ref}
      onInputValueChange={(value, details) => {
        // The previous popup can finish closing after the form has reset its controlled query.
        if (
          props.inputValue !== undefined &&
          (details.reason === "none" || details.reason === "input-clear") &&
          reset.isResetPending()
        ) {
          details.cancel();
          return;
        }
        props.onInputValueChange?.(value, details);
      }}
    />
  );
}
const ComboboxValue = Primitive.Value;

const iconControl =
  "relative inline-grid size-9 shrink-0 place-items-center rounded-[var(--lq-small-radius)] text-[var(--lg-muted)] outline-none hover:bg-[var(--lq-soft)] hover:text-[var(--lg-foreground)] active:bg-[var(--lq-selected)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--lg-focus)] data-disabled:pointer-events-none data-disabled:opacity-40";

function ComboboxTrigger({
  className,
  children = <ChevronDown aria-hidden="true" size={15} />,
  ...props
}: Primitive.Trigger.Props) {
  return (
    <Primitive.Trigger
      data-lq=""
      data-slot="combobox-trigger"
      aria-label="Show options"
      className={mergeClassName<Primitive.Trigger.State>(iconControl, className)}
      {...props}
      {...tactilePress(props, { spot: true })}
    >
      {children}
    </Primitive.Trigger>
  );
}

function ComboboxClear({
  className,
  children = <X aria-hidden="true" size={15} />,
  ...props
}: Primitive.Clear.Props) {
  return (
    <Primitive.Clear
      data-lq=""
      data-slot="combobox-clear"
      aria-label="Clear selection"
      className={mergeClassName<Primitive.Clear.State>(iconControl, className)}
      {...props}
      {...tactilePress(props, { spot: true })}
    >
      {children}
    </Primitive.Clear>
  );
}
function ComboboxInput({ className, ...props }: Primitive.Input.Props) {
  return (
    <Primitive.Input
      data-lq=""
      data-slot="combobox-input"
      className={mergeClassName<Primitive.Input.State>(
        "h-10 w-full min-w-0 rounded-[var(--lg-radius)] border border-transparent bg-[var(--lg-surface)] px-3 text-base font-normal tracking-normal text-[var(--lg-foreground)] [box-shadow:var(--lq-inset-shadow)] outline-none transition-[border-color,box-shadow] duration-[var(--lq-duration)] motion-reduce:transition-none placeholder:text-[var(--lg-muted)] focus-visible:border-[var(--lg-focus)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--lg-focus)] aria-invalid:border-[var(--lg-danger)] aria-invalid:focus-visible:outline-[color:var(--lg-danger)] read-only:[box-shadow:none] read-only:[background-image:none] read-only:border-[color:var(--lg-border)] read-only:bg-[var(--lq-soft)] disabled:opacity-60 disabled:shadow-none disabled:[background-image:none] disabled:border-[color:var(--lg-border)] sm:text-sm",
        className,
      )}
      {...props}
      onKeyDownCapture={(event) => {
        guardInputComposition(event);
        props.onKeyDownCapture?.(event);
      }}
    />
  );
}
// Base UI hides the background from assistive technology for an editable listbox.
// Keep its tab order in sync until the browser handles Tab or the portal closes.
function manageComboboxTabOrder(portal: HTMLDivElement | null) {
  if (!portal) return;
  const doc = portal.ownerDocument;
  const previous = new Map<HTMLElement, string | null>();
  const controls =
    'a[href], button, input, select, textarea, summary, [tabindex], [contenteditable="true"]';

  function exclude(control: HTMLElement) {
    if (control.tabIndex < 0 || control.matches(":disabled")) return;
    previous.set(control, control.getAttribute("tabindex"));
    control.tabIndex = -1;
  }
  function excludeTree(node: Node) {
    if (!(node instanceof HTMLElement)) return;
    exclude(node);
    node.querySelectorAll<HTMLElement>(controls).forEach(exclude);
  }

  // Limit ongoing observation to the background regions hidden by Base UI.
  const changes = new MutationObserver((records) => {
    for (const { target, type, addedNodes } of records) {
      if (!(target instanceof HTMLElement) || !target.closest('[aria-hidden="true"]')) continue;
      if (type === "childList") addedNodes.forEach(excludeTree);
      else exclude(target);
    }
  });
  const observer = new MutationObserver((records) => {
    for (const { target } of records) {
      if (
        !(target instanceof HTMLElement) ||
        target.ariaHidden !== "true" ||
        portal.contains(target) ||
        target.closest("[inert]")
      )
        continue;
      excludeTree(target);
      changes.observe(target, {
        subtree: true,
        childList: true,
        attributeFilter: ["disabled", "tabindex", "href"],
      });
    }
    observer.disconnect();
  });
  observer.observe(doc.body, { subtree: true, attributes: true, attributeFilter: ["aria-hidden"] });
  function restore() {
    observer.disconnect();
    changes.disconnect();
    doc.removeEventListener("keydown", onKeyDown, true);
    for (const [element, value] of previous) {
      if (element.getAttribute("tabindex") !== "-1") continue;
      if (value === null) element.removeAttribute("tabindex");
      else element.setAttribute("tabindex", value);
    }
    previous.clear();
  }
  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Tab") restore();
  }
  doc.addEventListener("keydown", onKeyDown, true);
  return restore;
}

type ComboboxContentProps = Primitive.Popup.Props & {
  sideOffset?: number;
  align?: Primitive.Positioner.Props["align"];
};
function ComboboxContent({
  className,
  sideOffset = 8,
  align = "start",
  ...props
}: ComboboxContentProps) {
  const direction = useDirection();
  return (
    <Primitive.Portal ref={manageComboboxTabOrder} container={useGlassPortal()}>
      <Primitive.Positioner
        dir={direction}
        collisionPadding={8}
        sideOffset={sideOffset}
        align={align}
        className="z-50 outline-none"
      >
        <Primitive.Popup
          dir={direction}
          data-lq=""
          data-lq-overlay=""
          data-slot="combobox-content"
          render={<Glass />}
          className={mergeClassName<Primitive.Popup.State>(
            "flex max-h-[var(--available-height)] w-[var(--anchor-width)] min-w-[min(12rem,var(--available-width))] max-w-[var(--available-width)] flex-col overflow-hidden rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-1.5 text-sm text-[var(--lg-foreground)] outline-none",
            className,
          )}
          {...props}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}
function ComboboxList({ className, ...props }: Primitive.List.Props) {
  return (
    <Primitive.List
      data-lq=""
      data-slot="combobox-list"
      className={mergeClassName<Primitive.List.State>(
        "min-h-0 max-h-72 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain scroll-py-1 outline-none empty:p-0",
        className,
      )}
      {...props}
    />
  );
}
function ComboboxItem({ className, children, ...props }: Primitive.Item.Props) {
  return (
    <Primitive.Item
      data-lq=""
      data-lq-option=""
      data-slot="combobox-item"
      className={mergeClassName<Primitive.Item.State>(
        "relative flex min-h-10 min-w-0 [overflow-wrap:anywhere] cursor-default items-center gap-2 rounded-[var(--lq-small-radius)] border border-transparent py-2 pe-3 ps-8 outline-none data-disabled:opacity-40 data-disabled:pointer-events-none",
        className,
      )}
      {...props}
      {...tactilePress(props, { spot: true })}
    >
      <Primitive.ItemIndicator className="pointer-events-none absolute start-2.5 inline-flex size-4 items-center justify-center text-[var(--lg-accent)]">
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
      </Primitive.ItemIndicator>
      {children}
    </Primitive.Item>
  );
}
function ComboboxEmpty({ className, ...props }: Primitive.Empty.Props) {
  return (
    <Primitive.Empty
      data-lq=""
      data-slot="combobox-empty"
      className={mergeClassName<Primitive.Empty.State>(
        "px-3 py-5 text-center text-sm text-[var(--lg-muted)] empty:hidden",
        className,
      )}
      {...props}
    />
  );
}
function ComboboxLabel({ className, ...props }: Primitive.Label.Props) {
  return (
    <Primitive.Label
      data-lq=""
      data-slot="combobox-label"
      className={mergeClassName<Primitive.Label.State>(
        "mb-2 block text-sm font-semibold text-[var(--lg-foreground)]",
        className,
      )}
      {...props}
    />
  );
}
const ComboboxGroup = Primitive.Group;
function ComboboxGroupLabel({ className, ...props }: Primitive.GroupLabel.Props) {
  return (
    <Primitive.GroupLabel
      data-lq=""
      data-slot="combobox-group-label"
      className={mergeClassName<Primitive.GroupLabel.State>(
        "px-3 py-2 text-xs font-semibold text-[var(--lg-muted)]",
        className,
      )}
      {...props}
    />
  );
}
export {
  Combobox,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
  ComboboxLabel,
  ComboboxValue,
  ComboboxClear,
  ComboboxGroup,
  ComboboxGroupLabel,
};
export type { ComboboxContentProps };
