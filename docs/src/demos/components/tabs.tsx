"use client";

import { useState } from "react";
import * as Tabs from "@liquid-glass/registry/components/tabs";

export default function TabsDemo() {
  const [releaseView, setReleaseView] = useState("notes");
  return (
    <div className="grid w-full max-w-md gap-5">
      <Tabs.Tabs defaultValue="overview">
        <Tabs.TabsList aria-label="Workspace view">
          <Tabs.TabsTrigger value="overview">Overview</Tabs.TabsTrigger>
          <Tabs.TabsTrigger value="activity">Activity</Tabs.TabsTrigger>
        </Tabs.TabsList>
        <Tabs.TabsContent value="overview" className="py-2 text-sm">
          Your workspace has 12 active projects.
        </Tabs.TabsContent>
        <Tabs.TabsContent value="activity" className="py-2 text-sm">
          Three reports were updated this week.
        </Tabs.TabsContent>
      </Tabs.Tabs>
      <Tabs.Tabs value={releaseView} onValueChange={setReleaseView}>
        <Tabs.TabsList variant="line" aria-label="Release details">
          <Tabs.TabsTrigger value="notes">Release notes</Tabs.TabsTrigger>
          <Tabs.TabsTrigger value="changes">Changes</Tabs.TabsTrigger>
        </Tabs.TabsList>
        <Tabs.TabsContent value="notes" className="py-2 text-sm">
          Version 2.4 is ready for review.
        </Tabs.TabsContent>
        <Tabs.TabsContent value="changes" className="py-2 text-sm">
          Saved filters now sync across devices.
        </Tabs.TabsContent>
      </Tabs.Tabs>
    </div>
  );
}
