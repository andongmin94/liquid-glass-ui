"use client";

import * as React from "react";
import * as Input from "@liquid-glass/registry/components/input";
import * as Label from "@liquid-glass/registry/components/label";

export default function LabelDemo() {
  const id = React.useId();
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label.Label htmlFor={id}>Project name</Label.Label>
      <Input.Input id={id} defaultValue="Studio North" />
    </div>
  );
}
