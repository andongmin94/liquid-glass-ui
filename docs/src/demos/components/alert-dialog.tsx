"use client";

import * as React from "react";
import * as AlertDialog from "@liquid-glass/registry/components/alert-dialog";
import * as Button from "@liquid-glass/registry/components/button";

export default function AlertDialogDemo() {
  const [removed, setRemoved] = React.useState(false);
  return (
    <div className="grid justify-items-start gap-3">
      <AlertDialog.AlertDialog>
        <AlertDialog.AlertDialogTrigger render={<Button.Button variant="outline" />}>
          Remove draft
        </AlertDialog.AlertDialogTrigger>
        <AlertDialog.AlertDialogContent>
          <AlertDialog.AlertDialogTitle>Remove this draft?</AlertDialog.AlertDialogTitle>
          <AlertDialog.AlertDialogDescription>
            This draft will be permanently removed from your workspace.
          </AlertDialog.AlertDialogDescription>
          <AlertDialog.AlertDialogFooter>
            <AlertDialog.AlertDialogCancel>Keep draft</AlertDialog.AlertDialogCancel>
            <AlertDialog.AlertDialogAction onClick={() => setRemoved(true)}>
              Remove draft
            </AlertDialog.AlertDialogAction>
          </AlertDialog.AlertDialogFooter>
        </AlertDialog.AlertDialogContent>
      </AlertDialog.AlertDialog>
      <output className="text-sm">{removed ? "Draft removed" : "Draft available"}</output>
    </div>
  );
}
