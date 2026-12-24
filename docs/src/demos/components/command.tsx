"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Activity, FolderOpen, ShieldCheck, UserRoundPlus, type LucideIcon } from "lucide-react";
import { Button } from "@liquid-glass/registry/components/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@liquid-glass/registry/components/command";
import { DialogTrigger } from "@liquid-glass/registry/components/dialog";

type WorkspaceCommand = {
  title: string;
  summary: string;
  keywords: string[];
  Icon: LucideIcon;
  result: string;
};

const workspace: WorkspaceCommand[] = [
  {
    title: "Open projects",
    summary: "Browse current work",
    keywords: ["files", "folders"],
    Icon: FolderOpen,
    result: "3 active projects · Aurora, Atlas and Relay.",
  },
  {
    title: "View activity",
    summary: "See the latest workspace updates",
    keywords: ["report", "history"],
    Icon: Activity,
    result: "Most recent update · Jordan published the Relay release notes.",
  },
];

const team: WorkspaceCommand[] = [
  {
    title: "Invite a teammate",
    summary: "View invitation details",
    keywords: ["people", "members"],
    Icon: UserRoundPlus,
    result: "2 seats available · Project members can invite teammates.",
  },
  {
    title: "Manage access",
    summary: "Review workspace permissions",
    keywords: ["roles", "billing", "security"],
    Icon: ShieldCheck,
    result: "Current role · Admin with member and billing access.",
  },
];

function PaletteContents({
  onRun,
  dialog,
  result,
}: {
  onRun: (command: WorkspaceCommand) => void;
  dialog?: boolean;
  result?: WorkspaceCommand;
}) {
  return (
    <>
      <CommandInput aria-label="Search workspace commands" placeholder="Find an action…" />
      <CommandList label="Workspace actions">
        <CommandEmpty>No commands match your search.</CommandEmpty>
        <CommandGroup heading="Workspace">
          {workspace.map((command) => (
            <ActionItem key={command.title} command={command} onRun={onRun} />
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Team">
          {team.map((command) => (
            <ActionItem key={command.title} command={command} onRun={onRun} />
          ))}
        </CommandGroup>
      </CommandList>
      <div className="grid gap-1.5 border-t border-[color:var(--lg-border)]/45 px-3 py-2 text-xs text-[var(--lq-command-muted)]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>
            <kbd className="font-sans font-semibold text-[var(--lg-foreground)]">↑ ↓</kbd> Move
          </span>
          <span>
            <kbd className="font-sans font-semibold text-[var(--lg-foreground)]">Enter</kbd> Run
          </span>
          {dialog && (
            <span>
              <kbd className="font-sans font-semibold text-[var(--lg-foreground)]">Esc</kbd> Close
            </span>
          )}
        </div>
        <div role="status" className={result ? "pb-1 text-sm [overflow-wrap:anywhere]" : "sr-only"}>
          {result && (
            <>
              <strong className="text-[var(--lg-foreground)]">{result.title}</strong>
              <span className="block">{result.result}</span>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function ActionItem({
  command,
  onRun,
}: {
  command: WorkspaceCommand;
  onRun: (command: WorkspaceCommand) => void;
}) {
  const { title, summary, keywords, Icon } = command;
  return (
    <CommandItem
      className="group"
      value={title}
      keywords={keywords}
      onSelect={() => onRun(command)}
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-[calc(var(--lg-radius)-5px)] bg-[color-mix(in_srgb,var(--lg-surface),var(--lg-accent)_8%)] text-[var(--lg-accent)]">
        <Icon size={16} aria-hidden />
      </span>
      <span className="grid min-w-0 gap-0.5 [overflow-wrap:anywhere]">
        <span className="font-semibold leading-snug">{title}</span>
        <span className="text-xs leading-snug text-[var(--lq-command-muted)]">{summary}</span>
      </span>
      <CommandShortcut
        className="hidden rounded border border-[color:var(--lg-border)] px-1.5 font-sans opacity-0 sm:block group-data-[selected=true]:opacity-100"
        aria-hidden
      >
        ↵
      </CommandShortcut>
    </CommandItem>
  );
}

export default function CommandDemo() {
  const [action, setAction] = useState<WorkspaceCommand>();
  const [open, setOpen] = useState(false);
  const dialogLauncher = useRef<HTMLButtonElement>(null);

  function handleShortcut(event: KeyboardEvent<HTMLDivElement>) {
    if (
      event.defaultPrevented ||
      event.nativeEvent.isComposing ||
      event.nativeEvent.keyCode === 229 ||
      event.repeat ||
      event.altKey ||
      event.shiftKey ||
      (!event.ctrlKey && !event.metaKey) ||
      event.key.toLowerCase() !== "j"
    )
      return;
    event.preventDefault();
    event.stopPropagation();
    if (open) {
      setOpen(false);
    } else {
      dialogLauncher.current?.focus();
      dialogLauncher.current?.click();
    }
  }

  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-2.5" onKeyDownCapture={handleShortcut}>
      <div className="justify-self-end">
        <CommandDialog
          open={open}
          onOpenChange={setOpen}
          title="Workspace commands"
          description="Find an action and run it with Enter."
          showCloseButton
          trigger={
            <DialogTrigger
              render={<Button ref={dialogLauncher} size="sm" />}
              aria-keyshortcuts="Control+J Meta+J"
            >
              Open dialog
              <kbd
                aria-hidden
                className="rounded-md bg-[var(--lg-surface)] px-1.5 py-0.5 font-sans text-xs text-[var(--lg-muted)]"
              >
                Ctrl / ⌘ J
              </kbd>
            </DialogTrigger>
          }
        >
          <PaletteContents
            dialog
            onRun={(command) => {
              setAction(command);
              setOpen(false);
            }}
          />
        </CommandDialog>
      </div>
      <Command label="Search workspace commands" loop>
        <PaletteContents onRun={setAction} result={action} />
      </Command>
    </div>
  );
}
