"use client";

import { useId, useState } from "react";
import * as NavigationMenu from "@liquid-glass/registry/components/navigation-menu";

const sections = {
  Overview: "See what Studio North is working on this month.",
  Collections: "Browse interface studies and the components behind them.",
  Stories: "Read the process notes behind the latest workspace redesign.",
};
type Section = keyof typeof sections;

export default function NavigationMenuDemo() {
  const viewId = useId();
  const [section, setSection] = useState<Section>("Overview");
  return (
    <div data-lq="" className="mx-auto grid w-full max-w-md gap-3">
      <NavigationMenu.NavigationMenu aria-label="Studio navigation">
        <NavigationMenu.NavigationMenuList>
          <NavigationMenu.NavigationMenuItem>
            <NavigationMenu.NavigationMenuTrigger>Discover</NavigationMenu.NavigationMenuTrigger>
            <NavigationMenu.NavigationMenuContent>
              {(["Collections", "Stories"] as const).map((item) => (
                <NavigationMenu.NavigationMenuLink
                  key={item}
                  href={`#${viewId}`}
                  active={section === item}
                  closeOnClick
                  onClick={() => setSection(item)}
                >
                  <span className="block font-semibold">{item}</span>
                  <span className="block text-xs text-[var(--lg-muted)]">{sections[item]}</span>
                </NavigationMenu.NavigationMenuLink>
              ))}
            </NavigationMenu.NavigationMenuContent>
          </NavigationMenu.NavigationMenuItem>
          <NavigationMenu.NavigationMenuItem>
            <NavigationMenu.NavigationMenuLink
              href={`#${viewId}`}
              active={section === "Overview"}
              closeOnClick
              onClick={() => setSection("Overview")}
            >
              Overview
            </NavigationMenu.NavigationMenuLink>
          </NavigationMenu.NavigationMenuItem>
        </NavigationMenu.NavigationMenuList>
        <NavigationMenu.NavigationMenuViewport />
      </NavigationMenu.NavigationMenu>
      <section
        className="grid min-h-28 content-start gap-2 rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-4"
        role="status"
      >
        <h3
          id={viewId}
          tabIndex={-1}
          className="scroll-mt-24 font-semibold text-[var(--lg-foreground)]"
        >
          {section}
        </h3>
        <p className="text-sm text-[var(--lg-muted)]">{sections[section]}</p>
      </section>
    </div>
  );
}
