"use client";

import * as Resizable from "@liquid-glass/registry/components/resizable";

export default function ResizableDemo() {
  return (
    <div
      data-lq=""
      className="h-40 w-full max-w-sm overflow-hidden rounded-xl border border-[var(--lg-border)]"
    >
      <Resizable.ResizablePanelGroup orientation="horizontal">
        <Resizable.ResizablePanel defaultSize="40%" minSize="25%">
          <div className="grid h-full place-items-center p-2 text-sm">Projects</div>
        </Resizable.ResizablePanel>
        <Resizable.ResizableHandle withHandle />
        <Resizable.ResizablePanel defaultSize="60%" minSize="30%">
          <div className="grid h-full place-items-center p-2 text-sm">Details</div>
        </Resizable.ResizablePanel>
      </Resizable.ResizablePanelGroup>
    </div>
  );
}
