"use client";

import { useState } from "react";
import * as Button from "@liquid-glass/registry/components/button";
import * as Drawer from "@liquid-glass/registry/components/drawer";
import * as Switch from "@liquid-glass/registry/components/switch";

export default function DrawerDemo() {
  const [updates, setUpdates] = useState(true);
  const [draft, setDraft] = useState(updates);

  return (
    <div data-lq="" className="grid justify-items-start gap-2">
      <Drawer.Drawer
        swipeDirection="down"
        onOpenChange={(open) => {
          if (open) setDraft(updates);
        }}
      >
        <Drawer.DrawerTrigger render={<Button.Button />}>Quick settings</Drawer.DrawerTrigger>
        <Drawer.DrawerContent>
          <Drawer.DrawerHeader>
            <Drawer.DrawerTitle>Quick settings</Drawer.DrawerTitle>
            <Drawer.DrawerDescription>Choose how this workspace updates.</Drawer.DrawerDescription>
          </Drawer.DrawerHeader>
          <label className="flex items-center gap-3 px-5">
            <Switch.Switch checked={draft} onCheckedChange={setDraft} /> Enable updates
          </label>
          <Drawer.DrawerFooter>
            <Drawer.DrawerClose
              render={<Button.Button variant="primary" />}
              onClick={() => setUpdates(draft)}
            >
              Done
            </Drawer.DrawerClose>
          </Drawer.DrawerFooter>
        </Drawer.DrawerContent>
      </Drawer.Drawer>
      <div role="status" className="text-sm text-[var(--lg-muted)]">
        Updates {updates ? "enabled" : "paused"}
      </div>
    </div>
  );
}
