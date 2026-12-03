"use client";

import * as React from "react";
import * as Button from "../../components/liquid-glass/button";
import * as DropdownMenu from "../../components/liquid-glass/dropdown-menu";

export default function DropdownMenuDemo() {
  const [selected, setSelected] = React.useState("No action selected");
  const [pinned, setPinned] = React.useState(false);
  return <div className="grid justify-items-start gap-3">
    <DropdownMenu.DropdownMenu>
      <DropdownMenu.DropdownMenuTrigger render={<Button.Button />}>Workspace actions</DropdownMenu.DropdownMenuTrigger>
      <DropdownMenu.DropdownMenuContent align="start">
        <DropdownMenu.DropdownMenuGroup>
          <DropdownMenu.DropdownMenuLabel>Current project</DropdownMenu.DropdownMenuLabel>
          {["Rename project", "Duplicate project", "Export project"].map(item => (
            <DropdownMenu.DropdownMenuItem key={item} onClick={() => setSelected(item)}>{item}</DropdownMenu.DropdownMenuItem>
          ))}
        </DropdownMenu.DropdownMenuGroup>
        <DropdownMenu.DropdownMenuSeparator />
        <DropdownMenu.DropdownMenuCheckboxItem checked={pinned} onCheckedChange={value => {
          setPinned(value);
          setSelected(value ? "Project pinned" : "Project unpinned");
        }}>Pin project</DropdownMenu.DropdownMenuCheckboxItem>
        <DropdownMenu.DropdownMenuSub>
          <DropdownMenu.DropdownMenuSubTrigger>View</DropdownMenu.DropdownMenuSubTrigger>
          <DropdownMenu.DropdownMenuSubContent>
            <DropdownMenu.DropdownMenuItem onClick={() => setSelected("List view")}>List view</DropdownMenu.DropdownMenuItem>
            <DropdownMenu.DropdownMenuItem onClick={() => setSelected("Grid view")}>Grid view</DropdownMenu.DropdownMenuItem>
          </DropdownMenu.DropdownMenuSubContent>
        </DropdownMenu.DropdownMenuSub>
      </DropdownMenu.DropdownMenuContent>
    </DropdownMenu.DropdownMenu>
    <output className="rounded-full bg-[var(--lg-surface)] px-3 py-1 text-sm">{selected}</output>
  </div>;
}
