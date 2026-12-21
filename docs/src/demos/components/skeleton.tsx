"use client";

import * as React from "react";
import { Card } from "@liquid-glass/registry/components/card";
import * as Avatar from "@liquid-glass/registry/components/avatar";
import * as Button from "@liquid-glass/registry/components/button";
import * as Skeleton from "@liquid-glass/registry/components/skeleton";

export default function SkeletonDemo() {
  const [loading, setLoading] = React.useState(true);
  return (
    <Card variant="inset" className="grid w-full max-w-xs p-4 gap-3">
      {loading ? (
        <div aria-label="Loading profile" role="status" className="flex items-center gap-3">
          <Skeleton.Skeleton className="size-10 rounded-full" />
          <div className="grid flex-1 gap-2">
            <Skeleton.Skeleton className="h-3 w-3/4" />
            <Skeleton.Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ) : (
        <div className="flex min-h-10 items-center gap-3 text-sm">
          <Avatar.Avatar>
            <Avatar.AvatarFallback>MN</Avatar.AvatarFallback>
          </Avatar.Avatar>{" "}
          Min Nguyen · Editor
        </div>
      )}
      <Button.Button
        variant="outline"
        className="w-fit"
        complete={!loading}
        completeLabel="Show skeleton"
        onClick={() => setLoading((value) => !value)}
      >
        Show content
      </Button.Button>
    </Card>
  );
}
