"use client";

import * as React from "react";
import * as Sidebar from "@liquid-glass/registry/components/sidebar";

export default function SidebarDemo() {
  const [page, setPage] = React.useState("Projects");
  return (
    <Sidebar.SidebarProvider className="min-h-48 max-w-lg overflow-hidden rounded-xl border border-[var(--lg-border)]">
      <Sidebar.Sidebar collapsible="offcanvas" variant="floating">
        <Sidebar.SidebarHeader>Studio North</Sidebar.SidebarHeader>
        <Sidebar.SidebarContent>
          <Sidebar.SidebarMenu>
            {["Projects", "People"].map((item) => (
              <Sidebar.SidebarMenuItem key={item}>
                <Sidebar.SidebarMenuButton isActive={page === item} onClick={() => setPage(item)}>
                  {item}
                </Sidebar.SidebarMenuButton>
              </Sidebar.SidebarMenuItem>
            ))}
          </Sidebar.SidebarMenu>
        </Sidebar.SidebarContent>
      </Sidebar.Sidebar>
      <Sidebar.SidebarInset className="min-w-0 gap-3 p-4">
        <Sidebar.SidebarTrigger />
        <output className="text-sm">{page}</output>
      </Sidebar.SidebarInset>
    </Sidebar.SidebarProvider>
  );
}
