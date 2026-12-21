"use client";

import { useState } from "react";
import { Button } from "@liquid-glass/registry/components/button";
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@liquid-glass/registry/components/field";
import { Form } from "@liquid-glass/registry/components/form";

type Profile = { name: string; email: string };

const initialProfile: Profile = { name: "Jamie Chen", email: "jamie@example.com" };

export default function FormDemo() {
  const [saved, setSaved] = useState(initialProfile);
  const [draft, setDraft] = useState(saved);
  const [errors, setErrors] = useState<{ email: string }>();
  const [status, setStatus] = useState("");

  function update(field: keyof Profile, value: string) {
    setDraft((profile) => ({ ...profile, [field]: value }));
    if (field === "email") setErrors(undefined);
    setStatus("");
  }

  function save(values: Profile) {
    if (values.email.toLowerCase() === "team@example.com") {
      setErrors({ email: "This address belongs to the workspace team." });
      return;
    }
    const profile = { ...values, name: values.name.trim() };
    setDraft(profile);
    setSaved(profile);
    setStatus(`Profile saved for ${profile.name}.`);
  }

  return (
    <Form<Profile>
      className="w-full max-w-sm gap-4 rounded-[calc(var(--lg-radius)+6px)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-4 [box-shadow:var(--lq-control-shadow)]"
      errors={errors}
      onFormSubmit={save}
      onReset={() => {
        setDraft(saved);
        setErrors(undefined);
        setStatus("Restored the saved profile.");
      }}
    >
      <h3 className="m-0 text-base font-semibold">Profile settings</h3>
      <Field
        name="name"
        validate={(value) =>
          typeof value === "string" && value !== "" && value.trim().length < 2
            ? "Enter at least two characters."
            : null
        }
      >
        <FieldLabel>Display name</FieldLabel>
        <FieldControl
          value={draft.name}
          onValueChange={(value) => update("name", value)}
          required
          autoComplete="name"
          maxLength={60}
          className="text-base sm:text-sm"
        />
        <FieldError match="valueMissing">Enter your display name.</FieldError>
        <FieldError match="customError" />
      </Field>
      <Field name="email">
        <FieldLabel>Work email</FieldLabel>
        <FieldControl
          type="email"
          value={draft.email}
          onValueChange={(value) => update("email", value)}
          required
          autoComplete="email"
          className="text-base sm:text-sm"
        />
        <FieldDescription>Use team@example.com to try an address already in use.</FieldDescription>
        <FieldError match="valueMissing">Enter your work email.</FieldError>
        <FieldError match="typeMismatch">Enter a valid email address.</FieldError>
        {errors && <FieldError />}
      </Field>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" variant="primary">
          Save profile
        </Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
      </div>
      <output className="min-h-5 text-sm text-[var(--lg-muted)] [overflow-wrap:anywhere]">
        {status}
      </output>
    </Form>
  );
}
