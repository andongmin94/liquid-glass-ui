"use client";

import * as React from "react";
import { commitCheckedChange, prepareCheckedChange } from "./checked-change";

import { cn } from "./component-utils";
import { tactilePress } from "./tactile-press";
import "./control-state.css";

type RadioGroupContextValue = {
  disabled?: boolean;
  name: string;
  onValueChange: (value: string) => void;
  required?: boolean;
  value?: string;
};

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null);

interface RadioGroupProps extends Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> {
  defaultValue?: string;
  disabled?: boolean;
  name?: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
  required?: boolean;
  value?: string;
}

function RadioGroup({
  children,
  className,
  defaultValue,
  disabled,
  name,
  onValueChange,
  ref,
  orientation = "vertical",
  required,
  value,
  ...props
}: RadioGroupProps) {
  const generatedName = React.useId();
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const currentValue = value ?? uncontrolledValue;
  const groupRef = React.useRef<HTMLDivElement>(null);
  const setRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      groupRef.current = node;
      const cleanup = typeof ref === "function" ? ref(node) : undefined;
      if (ref && typeof ref !== "function") ref.current = node;

      return () => {
        groupRef.current = null;
        if (typeof cleanup === "function") cleanup();
        else if (typeof ref === "function") ref(null);
        else if (ref) ref.current = null;
      };
    },
    [ref],
  );

  // Keep the controlled selection when the browser resets the form.
  React.useLayoutEffect(() => {
    if (value === undefined) return;
    groupRef.current?.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((radio) => {
      radio.defaultChecked = radio.checked;
    });
  });

  React.useLayoutEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    // Items can mount later or belong to a form outside the group.
    const root = group.getRootNode();
    const belongsToGroup = (event: Event) =>
      group.querySelector<HTMLInputElement>('input[type="radio"]')?.form === event.target;
    const restore = (event: Event) => {
      if (!belongsToGroup(event)) return;
      // React onReset may cancel later in event propagation.
      // Defer until the native reset decision is final.
      setTimeout(() => {
        if (!event.defaultPrevented) setUncontrolledValue(defaultValue);
      }, 0);
    };
    // The browser needs a name for arrow navigation, but only caller-supplied names belong in submissions.
    const omitGeneratedName = (event: Event) => {
      if (belongsToGroup(event)) (event as FormDataEvent).formData.delete(generatedName);
    };
    if (value === undefined) root.addEventListener("reset", restore, true);
    if (name === undefined) root.addEventListener("formdata", omitGeneratedName, true);
    return () => {
      root.removeEventListener("reset", restore, true);
      root.removeEventListener("formdata", omitGeneratedName, true);
    };
  }, [defaultValue, value, name, generatedName]);

  const updateValue = React.useCallback(
    (nextValue: string) => {
      if (value === undefined) {
        setUncontrolledValue(nextValue);
      }

      onValueChange?.(nextValue);
    },
    [onValueChange, value],
  );

  const context = React.useMemo(
    () => ({
      disabled,
      name: name ?? generatedName,
      onValueChange: updateValue,
      required,
      value: currentValue,
    }),
    [currentValue, disabled, generatedName, name, required, updateValue],
  );

  return (
    <RadioGroupContext.Provider value={context}>
      <div
        ref={setRef}
        role="radiogroup"
        aria-orientation={orientation}
        aria-required={required || undefined}
        aria-disabled={disabled || undefined}
        data-lq=""
        data-slot="radio-group"
        data-orientation={orientation}
        className={cn(
          "flex gap-3",
          orientation === "horizontal" ? "flex-row items-center" : "flex-col items-start",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

interface RadioGroupItemProps extends Omit<
  React.ComponentProps<"input">,
  "checked" | "defaultChecked" | "name" | "onChange" | "size" | "type"
> {
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  value: string;
}

function RadioGroupItem({
  className,
  disabled,
  required,
  onChange,
  onClickCapture,
  value,
  ...props
}: RadioGroupItemProps) {
  const context = React.useContext(RadioGroupContext);

  if (!context) {
    throw new Error("RadioGroupItem must be used inside RadioGroup.");
  }

  const isDisabled = disabled || context.disabled;
  const isChecked = context.value === value;

  return (
    <span
      data-lq=""
      data-slot="radio-group-item-root"
      className={cn("relative inline-flex size-5 shrink-0 align-middle", className)}
    >
      <input
        type="radio"
        data-lq=""
        data-slot="radio-group-item"
        className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer appearance-none rounded-full opacity-0 disabled:cursor-not-allowed"
        name={context.name}
        value={value}
        checked={isChecked}
        disabled={isDisabled}
        required={required || context.required}
        onClickCapture={(event) => {
          onClickCapture?.(event);
          prepareCheckedChange(event);
        }}
        onChange={(event) => {
          commitCheckedChange(event, onChange, (checked) => {
            if (checked) context.onValueChange(value);
          });
        }}
        {...props}
        {...tactilePress(props)}
      />
      <span
        aria-hidden="true"
        className="lq-check-surface flex size-5 items-center justify-center rounded-full border border-[color:var(--lg-border)] bg-[var(--lg-surface)] [box-shadow:var(--lq-inset-shadow)] peer-checked:border-[color:var(--lg-accent)] peer-checked:bg-[var(--lq-selected)] peer-disabled:opacity-50 peer-disabled:shadow-none peer-disabled:border-[color:var(--lg-muted)]/40 peer-focus-visible:outline-2 peer-focus-visible:outline-solid peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[color:var(--lg-focus)] peer-checked:[&>span]:opacity-100"
      >
        <span className="size-2 rounded-full bg-[var(--lg-accent)] opacity-0 transition-opacity duration-[var(--lq-duration)] motion-reduce:transition-none" />
      </span>
    </span>
  );
}

export { RadioGroup, RadioGroupItem };
