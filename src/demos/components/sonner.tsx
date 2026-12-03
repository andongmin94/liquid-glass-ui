"use client";

import * as Button from "../../components/liquid-glass/button";
import * as Sonner from "../../components/liquid-glass/sonner";

export default function SonnerDemo() {
  return <div><Sonner.Toaster /><Button.Button onClick={() => Sonner.toast.success("Import complete", { description: "Three records were added." })}>Show notification</Button.Button></div>;
}
