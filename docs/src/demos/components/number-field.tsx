"use client";

import * as React from "react";
import * as NumberField from "@liquid-glass/registry/components/number-field";

export default function NumberFieldDemo() {
  const id = React.useId();
  return (
    <NumberField.NumberField id={id} defaultValue={3} min={1} max={12} className="w-fit">
      <label htmlFor={id} className="text-sm font-semibold">
        Seats
      </label>
      <NumberField.NumberFieldGroup>
        <NumberField.NumberFieldDecrement aria-label="Remove one seat" />
        <NumberField.NumberFieldInput />
        <NumberField.NumberFieldIncrement aria-label="Add one seat" />
      </NumberField.NumberFieldGroup>
    </NumberField.NumberField>
  );
}
