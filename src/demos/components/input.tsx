"use client";

import * as Input from "../../components/liquid-glass/input";
import * as Label from "../../components/liquid-glass/label";

export default function InputDemo() {
  return <Label.Label className="grid w-full max-w-xs gap-2">Workspace URL<Input.Input type="url" placeholder="https://example.com" /></Label.Label>;
}
