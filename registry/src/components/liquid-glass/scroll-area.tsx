import * as React from "react";

import { cn } from "./component-utils";

function ScrollArea({
  className,
  viewportProps,
  style,
  ...props
}: React.ComponentProps<"div"> & { viewportProps?: React.ComponentProps<"div"> }) {
  return (
    <div
      {...props}
      {...viewportProps}
      data-lq=""
      data-slot="scroll-area"
      style={{ ...style, ...viewportProps?.style }}
      className={cn(
        "relative overflow-auto rounded-[var(--lq-panel-radius)] bg-[var(--lg-surface)] text-[var(--lg-foreground)] [scrollbar-color:var(--lg-muted)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--lg-muted)]/45 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:size-2",
        className,
        viewportProps?.className,
      )}
    />
  );
}

export { ScrollArea };
