"use client";

import * as React from "react";
import * as Button from "../../components/liquid-glass/button";
import * as Popover from "../../components/liquid-glass/popover";
import * as Switch from "../../components/liquid-glass/switch";

export default function PopoverDemo() {
  const [digest, setDigest] = React.useState(false);
  return (
    <Popover.Popover>
      <Popover.PopoverTrigger>Notifications</Popover.PopoverTrigger>
      <Popover.PopoverContent keepMounted>
        <Popover.PopoverTitle>Notification preferences</Popover.PopoverTitle>
        <Popover.PopoverDescription>
          Schedule a summary of activity instead of individual updates.
        </Popover.PopoverDescription>
        <label className="flex items-center justify-between gap-3 text-sm">
          Daily digest <Switch.Switch checked={digest} onCheckedChange={setDigest} />
        </label>
        <Popover.PopoverClose render={<Button.Button variant="outline" render={<button />} />}>
          Done
        </Popover.PopoverClose>
      </Popover.PopoverContent>
    </Popover.Popover>
  );
}
