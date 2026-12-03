"use client";

import * as React from "react";
import * as NavigationMenu from "../../components/liquid-glass/navigation-menu";

export default function NavigationMenuDemo() {
  const [section, setSection] = React.useState("Overview");
  return <div className="grid gap-3"><NavigationMenu.NavigationMenu aria-label="Studio navigation">
    <NavigationMenu.NavigationMenuList>
      <NavigationMenu.NavigationMenuItem><NavigationMenu.NavigationMenuTrigger>Discover</NavigationMenu.NavigationMenuTrigger><NavigationMenu.NavigationMenuContent>
        {["Collections", "Stories"].map(item => <NavigationMenu.NavigationMenuLink key={item} href="#discover" onClick={event => { event.preventDefault(); setSection(item); }}>{item}</NavigationMenu.NavigationMenuLink>)}
      </NavigationMenu.NavigationMenuContent></NavigationMenu.NavigationMenuItem>
      <NavigationMenu.NavigationMenuItem><NavigationMenu.NavigationMenuLink href="#overview" onClick={event => { event.preventDefault(); setSection("Overview"); }}>Overview</NavigationMenu.NavigationMenuLink></NavigationMenu.NavigationMenuItem>
    </NavigationMenu.NavigationMenuList><NavigationMenu.NavigationMenuViewport />
  </NavigationMenu.NavigationMenu><output className="text-sm">Current section · {section}</output></div>;
}
