"use client";

import * as React from "react";
import * as Button from "../../components/liquid-glass/button";
import * as Field from "../../components/liquid-glass/field";
import * as Form from "../../components/liquid-glass/form";

export default function FormDemo() {
  const [name, setName] = React.useState("Jamie");
  const [saved, setSaved] = React.useState(name);
  return <Form.Form className="grid w-full max-w-xs gap-3" onFormSubmit={() => setSaved(name)} onReset={() => setName(saved)}>
    <Field.Field name="name"><Field.FieldLabel>Display name</Field.FieldLabel><Field.FieldControl value={name} onValueChange={setName} required /><Field.FieldError match="valueMissing">Enter your name.</Field.FieldError></Field.Field>
    <div className="flex flex-wrap gap-2"><Button.Button type="submit" variant="primary">Save profile</Button.Button><Button.Button type="reset" variant="outline">Reset</Button.Button></div>
    <output className="text-sm">Saved profile · {saved}</output>
  </Form.Form>;
}
