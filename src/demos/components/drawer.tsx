"use client";

import * as Button from "../../components/liquid-glass/button";
import * as Drawer from "../../components/liquid-glass/drawer";
import * as Switch from "../../components/liquid-glass/switch";

export default function DrawerDemo() {
  return <Drawer.Drawer swipeDirection="down"><Drawer.DrawerTrigger render={<Button.Button />}>Quick settings</Drawer.DrawerTrigger>
    <Drawer.DrawerContent><Drawer.DrawerHeader><Drawer.DrawerTitle>Quick settings</Drawer.DrawerTitle><Drawer.DrawerDescription>Choose how this workspace updates.</Drawer.DrawerDescription></Drawer.DrawerHeader>
    <label className="flex items-center gap-3 px-5"><Switch.Switch defaultChecked /> Enable updates</label><Drawer.DrawerFooter><Drawer.DrawerClose render={<Button.Button variant="primary" />}>Done</Drawer.DrawerClose></Drawer.DrawerFooter></Drawer.DrawerContent>
  </Drawer.Drawer>;
}
