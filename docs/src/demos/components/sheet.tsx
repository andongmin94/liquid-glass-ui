"use client";

import * as React from "react";
import * as Button from "@liquid-glass/registry/components/button";
import * as Sheet from "@liquid-glass/registry/components/sheet";
import * as Switch from "@liquid-glass/registry/components/switch";

export default function SheetDemo() {
  const [focusMode, setFocusMode] = React.useState(false);
  return (
    <Sheet.Sheet>
      <Sheet.SheetTrigger render={<Button.Button />}>Open preferences</Sheet.SheetTrigger>
      <Sheet.SheetContent side="right">
        <Sheet.SheetHeader>
          <Sheet.SheetTitle>Preferences</Sheet.SheetTitle>
          <Sheet.SheetDescription>Manage your workspace display.</Sheet.SheetDescription>
        </Sheet.SheetHeader>
        <label className="flex items-center gap-3">
          <Switch.Switch checked={focusMode} onCheckedChange={setFocusMode} /> Focus mode
        </label>
        <Sheet.SheetFooter>
          <Sheet.SheetClose render={<Button.Button variant="primary" />}>Done</Sheet.SheetClose>
        </Sheet.SheetFooter>
      </Sheet.SheetContent>
    </Sheet.Sheet>
  );
}
