"use client";

import * as Tabs from "../../components/liquid-glass/tabs";

export default function TabsDemo() {
  return <Tabs.Tabs defaultValue="overview" className="w-full max-w-xs">
    <Tabs.TabsList aria-label="Workspace view"><Tabs.TabsTrigger value="overview">Overview</Tabs.TabsTrigger><Tabs.TabsTrigger value="activity">Activity</Tabs.TabsTrigger></Tabs.TabsList>
    <Tabs.TabsContent value="overview" className="py-2 text-sm">Your workspace has 12 active projects.</Tabs.TabsContent>
    <Tabs.TabsContent value="activity" className="py-2 text-sm">Three reports were updated this week.</Tabs.TabsContent>
  </Tabs.Tabs>;
}
