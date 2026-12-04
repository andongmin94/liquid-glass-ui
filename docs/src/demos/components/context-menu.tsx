"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@liquid-glass/registry/components/button";
import * as ContextMenu from "@liquid-glass/registry/components/context-menu";
import { Input } from "@liquid-glass/registry/components/input";

export default function ContextMenuDemo() {
  const [name, setName] = useState("Release notes");
  const [copies, setCopies] = useState(0);
  const [archived, setArchived] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft?.trim()) return;
    setName(draft.trim());
    setStatus(`Renamed to ${draft.trim()}.`);
    setDraft(null);
  }

  return <div className="grid w-full max-w-sm gap-3">
    <ContextMenu.ContextMenu>
      <ContextMenu.ContextMenuTrigger tabIndex={0} aria-label={`Actions for ${name}`} className="grid min-h-28 min-w-0 content-center gap-1 rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-4 [overflow-wrap:anywhere]">
        <strong className="text-[var(--lg-foreground)]">{name}</strong>
        <span className="text-sm text-[var(--lg-muted)]">{archived ? "Archived" : "Active"}{copies > 0 && ` · ${copies} ${copies === 1 ? "copy" : "copies"}`}</span>
        <span className="text-xs text-[var(--lg-muted)]">Right-click, touch and hold, or press Shift + F10.</span>
      </ContextMenu.ContextMenuTrigger>
      <ContextMenu.ContextMenuContent>
        <ContextMenu.ContextMenuItem onClick={() => { setCopies(value => value + 1); setStatus(`Duplicated ${name}.`); }}>Duplicate</ContextMenu.ContextMenuItem>
        <ContextMenu.ContextMenuItem onClick={() => setDraft(name)}>Rename</ContextMenu.ContextMenuItem>
        <ContextMenu.ContextMenuItem onClick={() => { setArchived(!archived); setStatus(archived ? `Restored ${name}.` : `Archived ${name}.`); }}>{archived ? "Restore" : "Archive"}</ContextMenu.ContextMenuItem>
      </ContextMenu.ContextMenuContent>
    </ContextMenu.ContextMenu>
    {draft !== null && <form className="grid gap-2 rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-3" onSubmit={save}>
      <label className="grid gap-1.5 text-sm">Document name <Input value={draft} required maxLength={100} onChange={event => setDraft(event.target.value)} /></label>
      <div className="flex flex-wrap gap-2"><Button size="sm" variant="primary" type="submit">Save name</Button><Button size="sm" variant="ghost" type="button" onClick={() => setDraft(null)}>Cancel</Button></div>
    </form>}
    <div role="status" className={status ? "text-sm text-[var(--lg-muted)]" : "sr-only"}>{status}</div>
  </div>;
}
