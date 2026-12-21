"use client";

import { Glass } from "glisse";
import { Menubar as Primitive } from "@base-ui/react/menubar";
import { Menu } from "@base-ui/react/menu";
import { mergeClassName } from "./component-utils";
import { tactilePress } from "./tactile-press";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "./dropdown-menu";

function Menubar({ className, ...props }: Primitive.Props) {
  return (
    <Primitive
      data-lq=""
      render={<Glass />}
      data-slot="menubar"
      className={mergeClassName<Primitive.State>(
        "flex w-fit max-w-full flex-wrap items-center gap-1 rounded-[var(--lq-panel-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-1 [box-shadow:var(--lq-inset-shadow)] data-[orientation=vertical]:flex-col data-[orientation=vertical]:flex-nowrap data-[orientation=vertical]:items-stretch",
        className,
      )}
      {...props}
    />
  );
}
function MenubarTrigger<Payload>({ className, ...props }: Menu.Trigger.Props<Payload>) {
  return (
    <Menu.Trigger
      data-lq=""
      data-slot="menubar-trigger"
      className={mergeClassName<Menu.Trigger.State>(
        "inline-flex min-h-9 items-center rounded-[var(--lg-radius)] px-3 py-2 text-sm font-semibold text-[var(--lg-foreground)] outline-none transition-[background-color,box-shadow] duration-[var(--lq-duration)] motion-reduce:transition-none hover:bg-[var(--lq-soft)] focus-visible:ring-2 focus-visible:ring-[var(--lg-focus)] data-[popup-open]:bg-[var(--lg-surface)] data-[popup-open]:text-[var(--lg-accent)] data-[popup-open]:[box-shadow:var(--lq-inset-shadow)] data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
      {...tactilePress(props)}
    />
  );
}

// Menubar supplies roving focus; the existing menu parts supply popup behavior.
export {
  Menubar,
  MenubarTrigger,
  DropdownMenu as MenubarMenu,
  DropdownMenuContent as MenubarContent,
  DropdownMenuItem as MenubarItem,
  DropdownMenuCheckboxItem as MenubarCheckboxItem,
  DropdownMenuRadioGroup as MenubarRadioGroup,
  DropdownMenuRadioItem as MenubarRadioItem,
  DropdownMenuGroup as MenubarGroup,
  DropdownMenuLabel as MenubarLabel,
  DropdownMenuSeparator as MenubarSeparator,
  DropdownMenuShortcut as MenubarShortcut,
  DropdownMenuSub as MenubarSub,
  DropdownMenuSubTrigger as MenubarSubTrigger,
  DropdownMenuSubContent as MenubarSubContent,
};
