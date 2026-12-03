"use client";

import * as React from "react";
import * as Button from "../../components/liquid-glass/button";
import * as DropdownMenu from "../../components/liquid-glass/dropdown-menu";

export default function DropdownMenuDemo() {
  const [selected, setSelected] = React.useState("No action selected");
  return <div className="grid justify-items-start gap-3"><DropdownMenu.DropdownMenu>
    <DropdownMenu.DropdownMenuTrigger render={<Button.Button />}>Workspace actions</DropdownMenu.DropdownMenuTrigger>
    <DropdownMenu.DropdownMenuContent align="start"><DropdownMenu.DropdownMenuGroup><DropdownMenu.DropdownMenuLabel>Current project</DropdownMenu.DropdownMenuLabel>
      {["Rename project", "Duplicate project", "Export project"].map(item => <DropdownMenu.DropdownMenuItem key={item} onClick={() => setSelected(item)}>{item}</DropdownMenu.DropdownMenuItem>)}
    </DropdownMenu.DropdownMenuGroup></DropdownMenu.DropdownMenuContent>
  </DropdownMenu.DropdownMenu><output className="text-sm">{selected}</output></div>;
}
