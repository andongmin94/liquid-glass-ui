"use client";

import { useState } from "react";
import * as Menubar from "@liquid-glass/registry/components/menubar";

const original = {
  title: "Release notes",
  summary: "Document the fixes available in this month’s release.",
};
const blank = { title: "Untitled document", summary: "This document is ready for a new draft." };

export default function MenubarDemo() {
  const [document, setDocument] = useState(original);
  const [previous, setPrevious] = useState<typeof original>();
  const [status, setStatus] = useState("");

  function createDocument() {
    setPrevious(document);
    setDocument(blank);
    setStatus("New file added.");
  }

  function exportDocument() {
    const file = new Blob([`${document.title}\n\n${document.summary}\n`], { type: "text/plain" });
    const localUrl = URL.createObjectURL(file);
    const download = window.document.createElement("a");
    download.href = localUrl;
    download.download = `${document.title.toLowerCase().replaceAll(" ", "-")}.txt`;
    download.click();
    setTimeout(() => URL.revokeObjectURL(localUrl), 1000);
    setStatus(`Exported ${document.title}.`);
  }

  return (
    <div data-lq="" className="grid w-full max-w-sm gap-3">
      <Menubar.Menubar aria-label="Document commands">
        <Menubar.MenubarMenu>
          <Menubar.MenubarTrigger>File</Menubar.MenubarTrigger>
          <Menubar.MenubarContent>
            <Menubar.MenubarItem onClick={createDocument}>New file</Menubar.MenubarItem>
            <Menubar.MenubarItem onClick={exportDocument}>Export</Menubar.MenubarItem>
          </Menubar.MenubarContent>
        </Menubar.MenubarMenu>
        <Menubar.MenubarMenu>
          <Menubar.MenubarTrigger>Edit</Menubar.MenubarTrigger>
          <Menubar.MenubarContent>
            <Menubar.MenubarItem
              disabled={!previous}
              onClick={() => {
                if (previous) {
                  setDocument(previous);
                  setPrevious(undefined);
                  setStatus("Undone. The previous document is open.");
                }
              }}
            >
              Undo
            </Menubar.MenubarItem>
          </Menubar.MenubarContent>
        </Menubar.MenubarMenu>
      </Menubar.Menubar>
      <section className="grid min-h-28 content-start gap-1 rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-4">
        <h3 className="font-semibold text-[var(--lg-foreground)]">{document.title}</h3>
        <p className="text-sm text-[var(--lg-muted)]">{document.summary}</p>
      </section>
      <div role="status" className={status ? "text-sm text-[var(--lg-muted)]" : "sr-only"}>
        {status}
      </div>
    </div>
  );
}
