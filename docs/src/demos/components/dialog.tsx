"use client";

import * as React from "react";
import * as Button from "@liquid-glass/registry/components/button";
import * as Dialog from "@liquid-glass/registry/components/dialog";
import * as Input from "@liquid-glass/registry/components/input";
import * as Label from "@liquid-glass/registry/components/label";

export default function DialogDemo() {
  const [label, setLabel] = React.useState("Studio North");
  const [draft, setDraft] = React.useState(label);
  return (
    <div className="grid justify-items-start gap-3">
      <Dialog.Dialog
        onOpenChange={(open) => {
          if (open) setDraft(label);
        }}
      >
        <Dialog.DialogTrigger render={<Button.Button />}>Edit workspace</Dialog.DialogTrigger>
        <Dialog.DialogContent>
          <Dialog.DialogHeader>
            <Dialog.DialogTitle>Edit workspace</Dialog.DialogTitle>
            <Dialog.DialogDescription>
              Choose a name your teammates can recognize in their workspace switcher.
            </Dialog.DialogDescription>
          </Dialog.DialogHeader>
          <Label.Label>
            Workspace name
            <Input.Input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="mt-2"
            />
          </Label.Label>
          <Dialog.DialogFooter>
            <Dialog.DialogClose render={<Button.Button variant="outline" />}>
              Cancel
            </Dialog.DialogClose>
            <Dialog.DialogClose
              render={<Button.Button variant="primary" disabled={!draft.trim()} />}
              onClick={() => setLabel(draft.trim())}
            >
              Save changes
            </Dialog.DialogClose>
          </Dialog.DialogFooter>
        </Dialog.DialogContent>
      </Dialog.Dialog>
      <output className="text-sm">{label}</output>
    </div>
  );
}
