"use client";

import * as Field from "../../components/liquid-glass/field";
import * as Fieldset from "../../components/liquid-glass/fieldset";

export default function FieldsetDemo() {
  return <Fieldset.Fieldset className="w-full max-w-xs"><Fieldset.FieldsetLegend>Profile</Fieldset.FieldsetLegend>
    <Field.Field name="city"><Field.FieldLabel>City</Field.FieldLabel><Field.FieldControl defaultValue="Seoul" /></Field.Field>
    <Field.Field name="team"><Field.FieldLabel>Team</Field.FieldLabel><Field.FieldControl defaultValue="Design" /></Field.Field>
  </Fieldset.Fieldset>;
}
