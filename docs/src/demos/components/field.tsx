"use client";

import * as Field from "@liquid-glass/registry/components/field";

export default function FieldDemo() {
  return (
    <Field.Field name="displayName" validationMode="onBlur" className="w-full max-w-xs">
      <Field.FieldLabel>Display name</Field.FieldLabel>
      <Field.FieldControl required defaultValue="Jamie" />
      <Field.FieldDescription>This name appears beside your comments.</Field.FieldDescription>
      <Field.FieldError match="valueMissing">Enter a display name.</Field.FieldError>
    </Field.Field>
  );
}
