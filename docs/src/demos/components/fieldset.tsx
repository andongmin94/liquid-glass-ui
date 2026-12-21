"use client";

import * as React from "react";
import * as Checkbox from "@liquid-glass/registry/components/checkbox";
import * as Field from "@liquid-glass/registry/components/field";
import * as Fieldset from "@liquid-glass/registry/components/fieldset";

export default function FieldsetDemo() {
  const [disabled, setDisabled] = React.useState(false);
  return (
    <div className="grid w-full max-w-xs gap-3">
      <Fieldset.Fieldset disabled={disabled}>
        <Fieldset.FieldsetLegend>Profile</Fieldset.FieldsetLegend>
        <Field.Field name="city">
          <Field.FieldLabel>City</Field.FieldLabel>
          <Field.FieldControl defaultValue="Seoul" />
        </Field.Field>
        <Field.Field name="team">
          <Field.FieldLabel>Team</Field.FieldLabel>
          <Field.FieldControl defaultValue="Design" />
        </Field.Field>
      </Fieldset.Fieldset>
      <label className="inline-flex w-fit items-center gap-2 text-sm">
        <Checkbox.Checkbox checked={disabled} onCheckedChange={setDisabled} />
        Lock profile fields
      </label>
    </div>
  );
}
