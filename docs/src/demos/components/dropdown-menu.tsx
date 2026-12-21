"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Copy, Ellipsis, FileDown, Folder, LayoutGrid, PencilLine, Pin } from "lucide-react";
import { Button } from "@liquid-glass/registry/components/button";
import { Input } from "@liquid-glass/registry/components/input";
import * as DropdownMenu from "@liquid-glass/registry/components/dropdown-menu";

type Project = { id: number; name: string; pinned: boolean };

export default function DropdownMenuDemo() {
  const [projects, setProjects] = useState<Project[]>([{ id: 1, name: "Aurora", pinned: false }]);
  const [view, setView] = useState<"list" | "grid">("list");
  const [status, setStatus] = useState("");
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const editorId = useId();
  const editingField = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const openEditorOnClose = useRef(false);
  const active = projects[0];

  useEffect(() => {
    if (editing) editingField.current?.focus();
  }, [editing]);

  function rename() {
    const name = draft.trim();
    if (!name) return;
    setProjects(([project, ...rest]) => [{ ...project, name }, ...rest]);
    setStatus("Renamed to " + name + ".");
    setEditing(false);
    trigger.current?.focus();
  }

  function duplicate() {
    const name = active.name + (projects.length === 1 ? " copy" : " copy " + projects.length);
    setProjects((list) => [...list, { id: list.length + 1, name, pinned: false }]);
    setStatus("Created " + name + ".");
  }

  function exportProject() {
    const download = document.createElement("a");
    download.href =
      "data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(active, null, 2));
    download.download = "project.json";
    download.click();
    setStatus("Exported " + active.name + ".");
  }

  return (
    <div
      data-lq=""
      className="grid w-full max-w-md min-w-0 gap-4 rounded-[calc(var(--lg-radius)+6px)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] text-[var(--lg-foreground)] p-4 [box-shadow:var(--lq-control-shadow)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="m-0 text-base font-semibold">Projects</h3>
        <DropdownMenu.DropdownMenu
          onOpenChange={(open) => {
            if (open) openEditorOnClose.current = false;
          }}
          onOpenChangeComplete={(open) => {
            if (!open && openEditorOnClose.current) setEditing(true);
          }}
        >
          <DropdownMenu.DropdownMenuTrigger render={<Button ref={trigger} size="sm" />}>
            <Ellipsis aria-hidden /> Workspace actions
          </DropdownMenu.DropdownMenuTrigger>
          <DropdownMenu.DropdownMenuContent
            align="end"
            collisionPadding={16}
            className="w-56"
            finalFocus={() => !openEditorOnClose.current}
          >
            <DropdownMenu.DropdownMenuGroup>
              <DropdownMenu.DropdownMenuLabel>{active.name}</DropdownMenu.DropdownMenuLabel>
              <DropdownMenu.DropdownMenuItem
                onClick={() => {
                  setDraft(active.name);
                  openEditorOnClose.current = true;
                }}
              >
                <PencilLine aria-hidden /> Rename project
              </DropdownMenu.DropdownMenuItem>
              <DropdownMenu.DropdownMenuItem onClick={duplicate}>
                <Copy aria-hidden /> Duplicate project
              </DropdownMenu.DropdownMenuItem>
              <DropdownMenu.DropdownMenuItem onClick={exportProject}>
                <FileDown aria-hidden /> Export project
              </DropdownMenu.DropdownMenuItem>
            </DropdownMenu.DropdownMenuGroup>
            <DropdownMenu.DropdownMenuSeparator />
            <DropdownMenu.DropdownMenuCheckboxItem
              checked={active.pinned}
              onCheckedChange={(pinned) => {
                setProjects(([project, ...rest]) => [{ ...project, pinned }, ...rest]);
                setStatus(pinned ? "Project pinned." : "Project unpinned.");
              }}
            >
              Pin project
            </DropdownMenu.DropdownMenuCheckboxItem>
            <DropdownMenu.DropdownMenuSub>
              <DropdownMenu.DropdownMenuSubTrigger>
                <LayoutGrid className="size-4 shrink-0" aria-hidden /> View
              </DropdownMenu.DropdownMenuSubTrigger>
              <DropdownMenu.DropdownMenuSubContent collisionPadding={16}>
                <DropdownMenu.DropdownMenuRadioGroup value={view} onValueChange={setView}>
                  <DropdownMenu.DropdownMenuRadioItem value="list">
                    List view
                  </DropdownMenu.DropdownMenuRadioItem>
                  <DropdownMenu.DropdownMenuRadioItem value="grid">
                    Grid view
                  </DropdownMenu.DropdownMenuRadioItem>
                </DropdownMenu.DropdownMenuRadioGroup>
              </DropdownMenu.DropdownMenuSubContent>
            </DropdownMenu.DropdownMenuSub>
          </DropdownMenu.DropdownMenuContent>
        </DropdownMenu.DropdownMenu>
      </div>

      {editing && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            rename();
          }}
          className="grid min-w-0 gap-2"
        >
          <label htmlFor={editorId} className="text-sm font-medium">
            Project name
          </label>
          <Input
            ref={editingField}
            id={editorId}
            required
            maxLength={64}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            <Button type="submit" size="sm" variant="primary" disabled={!draft.trim()}>
              Save name
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setEditing(false);
                trigger.current?.focus();
              }}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      <ul
        aria-label="Workspace projects"
        data-view={view}
        className={
          view === "grid"
            ? "m-0 grid list-none grid-cols-2 gap-2 p-0"
            : "m-0 grid list-none gap-2 p-0"
        }
      >
        {projects.map((project) => (
          <li
            key={project.id}
            className="flex min-w-0 items-start gap-2 rounded-[var(--lg-radius)] border border-[color:var(--lg-border)]/55 bg-[var(--lq-inset)] px-3 py-2.5 text-sm"
          >
            <Folder aria-hidden className="mt-0.5 size-4 shrink-0 text-[var(--lg-accent)]" />
            <span className="min-w-0 flex-1 font-medium [overflow-wrap:anywhere]">
              {project.name}
            </span>
            {project.pinned && (
              <Pin
                aria-label="Pinned"
                role="img"
                className="mt-0.5 size-4 shrink-0 text-[var(--lg-accent)]"
              />
            )}
          </li>
        ))}
      </ul>
      <output
        className={status ? "text-sm text-[var(--lg-muted)] [overflow-wrap:anywhere]" : "sr-only"}
      >
        {status}
      </output>
    </div>
  );
}
