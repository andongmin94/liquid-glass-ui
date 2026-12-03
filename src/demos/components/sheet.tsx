"use client";

import * as React from "react";
import * as Button from "../../components/liquid-glass/button";
import * as Sheet from "../../components/liquid-glass/sheet";
import * as Switch from "../../components/liquid-glass/switch";

export default function SheetDemo() {
  const [focusMode, setFocusMode] = React.useState(false);
  return <Sheet.Sheet><Sheet.SheetTrigger render={<Button.Button />}>Open preferences</Sheet.SheetTrigger><Sheet.SheetContent side="right">
    <Sheet.SheetHeader><Sheet.SheetTitle>Preferences</Sheet.SheetTitle><Sheet.SheetDescription>Manage your workspace display.</Sheet.SheetDescription></Sheet.SheetHeader>
    <label className="flex items-center gap-3"><Switch.Switch checked={focusMode} onCheckedChange={setFocusMode} /> Focus mode</label>
    <Sheet.SheetFooter><Sheet.SheetClose render={<Button.Button variant="primary" />}>Done</Sheet.SheetClose></Sheet.SheetFooter>
  </Sheet.SheetContent></Sheet.Sheet>;
}
