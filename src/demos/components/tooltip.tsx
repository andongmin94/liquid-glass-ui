"use client";

import * as Button from "../../components/liquid-glass/button";
import * as Tooltip from "../../components/liquid-glass/tooltip";
import { useId } from "react";

export default function TooltipDemo() {
  const description = useId();
  return (
    <Tooltip.TooltipProvider delay={250}>
      <Tooltip.Tooltip>
        <Tooltip.TooltipTrigger aria-describedby={description} render={<Button.Button variant="outline" />}>Usage details</Tooltip.TooltipTrigger>
        <Tooltip.TooltipContent id={description}>Includes workspaces created in the last 30 days.</Tooltip.TooltipContent>
      </Tooltip.Tooltip>
    </Tooltip.TooltipProvider>
  );
}
