"use client";

import * as React from "react";
import * as Label from "@liquid-glass/registry/components/label";
import * as Textarea from "@liquid-glass/registry/components/textarea";

export default function TextareaDemo() {
  const id = React.useId();
  const [message, setMessage] = React.useState("");
  return (
    <div data-lq="" className="grid w-full max-w-xs gap-2">
      <Label.Label htmlFor={id}>Project note</Label.Label>
      <Textarea.Textarea
        id={id}
        aria-describedby={`${id}-count`}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Share an update…"
        maxLength={180}
      />
      <span id={`${id}-count`} className="justify-self-end text-xs text-[var(--lg-muted)]">
        {message.length} / 180
      </span>
    </div>
  );
}
