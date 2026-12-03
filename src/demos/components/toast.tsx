"use client";

import * as Button from "../../components/liquid-glass/button";
import * as Toast from "../../components/liquid-glass/toast";

export default function ToastDemo() {
  function Notify() {
    const manager = Toast.useToast();
    return <Button.Button onClick={() => manager.add({ title: "Draft saved", description: "Your team can review the latest version.", timeout: 4000, type: "success" })}>Show toast</Button.Button>;
  }
  return <Toast.ToastProvider><Notify /><Toast.Toaster /></Toast.ToastProvider>;
}
