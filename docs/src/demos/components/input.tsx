"use client";

import * as Input from "@liquid-glass/registry/components/input";
import * as Label from "@liquid-glass/registry/components/label";

export default function InputDemo() {
  return (
    <Label.Label className="grid w-full max-w-xs gap-2">
      Workspace URL
      <Input.Input type="url" placeholder="https://example.com" />
    </Label.Label>
  );
}
