"use client";

import * as React from "react";
import * as Label from "../../components/liquid-glass/label";
import * as Textarea from "../../components/liquid-glass/textarea";

export default function TextareaDemo() {
  const [message, setMessage] = React.useState("");
  return <Label.Label className="grid w-full max-w-xs gap-2">Project note<Textarea.Textarea value={message} onChange={event => setMessage(event.target.value)} placeholder="Share an update…" maxLength={180} /><span className="justify-self-end text-xs text-[var(--lg-muted)]">{message.length} / 180</span></Label.Label>;
}
