"use client";

import * as React from "react";
import * as InputGroup from "@liquid-glass/registry/components/input-group";

export default function InputGroupDemo() {
  const [query, setQuery] = React.useState("");
  return (
    <InputGroup.InputGroup className="w-full max-w-xs">
      <InputGroup.InputGroupAddon>
        <InputGroup.InputGroupText>Find</InputGroup.InputGroupText>
      </InputGroup.InputGroupAddon>
      <InputGroup.InputGroupInput
        aria-label="Search projects"
        placeholder="Search projects…"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <InputGroup.InputGroupAddon align="inline-end">
        <InputGroup.InputGroupButton variant="ghost" onClick={() => setQuery("")}>
          Clear
        </InputGroup.InputGroupButton>
      </InputGroup.InputGroupAddon>
    </InputGroup.InputGroup>
  );
}
