"use client";

import * as React from "react";
import * as Menubar from "../../components/liquid-glass/menubar";

export default function MenubarDemo() {
  const [last, setLast] = React.useState("Ready");
  return <div className="grid gap-3"><Menubar.Menubar aria-label="Document commands">
    <Menubar.MenubarMenu><Menubar.MenubarTrigger>File</Menubar.MenubarTrigger><Menubar.MenubarContent><Menubar.MenubarItem onClick={() => setLast("New file")}>New file</Menubar.MenubarItem><Menubar.MenubarItem onClick={() => setLast("Exported")}>Export</Menubar.MenubarItem></Menubar.MenubarContent></Menubar.MenubarMenu>
    <Menubar.MenubarMenu><Menubar.MenubarTrigger>Edit</Menubar.MenubarTrigger><Menubar.MenubarContent><Menubar.MenubarItem onClick={() => setLast("Undone")}>Undo</Menubar.MenubarItem></Menubar.MenubarContent></Menubar.MenubarMenu>
  </Menubar.Menubar><output className="text-sm">{last}</output></div>;
}
