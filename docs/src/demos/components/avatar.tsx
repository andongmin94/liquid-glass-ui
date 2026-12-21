"use client";

import { useState } from "react";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@liquid-glass/registry/components/avatar";
import { Button } from "@liquid-glass/registry/components/button";

const editors = [
  ["MJ", "Min Jin"],
  ["ET", "Erin Turner"],
  ["YK", "Yuna Kim"],
  ["LM", "Leo Martin"],
  ["AK", "Ana Kim"],
];

export default function AvatarDemo() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="grid justify-items-center gap-4">
      <AvatarGroup aria-label="Project editors">
        {editors.slice(0, expanded ? editors.length : 3).map(([initials, name]) => (
          <Avatar
            key={name}
            size="lg"
            role="img"
            aria-label={name + (initials === "MJ" ? ", online" : "")}
          >
            <AvatarFallback>{initials}</AvatarFallback>
            {initials === "MJ" && <AvatarBadge />}
          </Avatar>
        ))}
        {!expanded && <AvatarGroupCount>+2</AvatarGroupCount>}
      </AvatarGroup>
      <Button
        size="sm"
        variant="outline"
        aria-expanded={expanded}
        complete={expanded}
        completeLabel="Show fewer"
        onClick={() => setExpanded(!expanded)}
      >
        Show all editors
      </Button>
    </div>
  );
}
