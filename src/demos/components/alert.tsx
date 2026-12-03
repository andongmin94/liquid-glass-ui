"use client";

import * as Alert from "../../components/liquid-glass/alert";

export default function AlertDemo() {
  return <Alert.Alert className="max-w-sm"><Alert.AlertTitle>Workspace updated</Alert.AlertTitle><Alert.AlertDescription>Your team can now open the new report.</Alert.AlertDescription></Alert.Alert>;
}
