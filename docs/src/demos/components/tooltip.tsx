"use client";

import * as Button from "@liquid-glass/registry/components/button";
import * as Tooltip from "@liquid-glass/registry/components/tooltip";
import { useId } from "react";

export default function TooltipDemo() {
  const description = useId();
  return (
    <Tooltip.TooltipProvider delay={250}>
      <Tooltip.Tooltip>
        <Tooltip.TooltipTrigger
          aria-describedby={description}
          render={<Button.Button variant="outline" />}
        >
          Usage details
        </Tooltip.TooltipTrigger>
        <Tooltip.TooltipContent id={description} collisionPadding={16}>
          Includes workspaces created in the last 30 days.
        </Tooltip.TooltipContent>
      </Tooltip.Tooltip>
    </Tooltip.TooltipProvider>
  );
}
