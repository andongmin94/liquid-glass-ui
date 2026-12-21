import { useRef, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
} from "@liquid-glass/registry/components/carousel";
import { Checkbox } from "@liquid-glass/registry/components/checkbox";
import { Switch } from "@liquid-glass/registry/components/switch";
import ContextMenuDemo from "../src/demos/components/context-menu";
import DataTableDemo from "../src/demos/components/data-table";

export default function Controls() {
  const [locked, setLocked] = useState(true);
  const [changes, setChanges] = useState<string[]>([]);
  const [parentChecked, setParentChecked] = useState(false);
  const [parentChanges, setParentChanges] = useState<string[]>([]);
  const parentCanceled = useRef(new Set<string>());
  const record = (name: string) => (checked: boolean) =>
    setChanges((current) => [...current, `${name}: ${checked}`]);

  return (
    <main>
      <form aria-label="Preference controls" className="flex items-center gap-4">
        <Checkbox
          aria-label="Locked checkbox"
          defaultChecked
          name="checkbox"
          readOnly={locked}
          onCheckedChange={record("Checkbox")}
        />
        <Switch
          aria-label="Locked switch"
          defaultChecked
          name="switch"
          readOnly={locked}
          onCheckedChange={record("Switch")}
        />
        <Checkbox
          aria-label="Cancel checkbox change"
          onChange={(event) => {
            if (locked) event.preventDefault();
          }}
          onCheckedChange={record("Guarded checkbox")}
        />
        <Switch
          aria-label="Cancel switch change"
          onChange={(event) => {
            if (locked) event.preventDefault();
          }}
          onCheckedChange={record("Guarded switch")}
        />
        <button type="button" onClick={() => setLocked(false)}>
          Allow editing
        </button>
        <output>Changes: {changes.join(", ") || "none"}</output>
      </form>
      <form
        aria-label="Parent cancellation"
        className="flex items-center gap-4"
        onChange={(event) => {
          const target = event.nativeEvent.target;
          if (!(target instanceof HTMLInputElement)) return;
          const { name } = target;
          if (name === "switch") event.stopPropagation();
          if (parentCanceled.current.has(name)) return;
          parentCanceled.current.add(name);
          event.preventDefault();
        }}
      >
        <Checkbox
          name="checkbox"
          aria-label="Parent controlled checkbox"
          checked={parentChecked}
          onCheckedChange={(checked) => {
            setParentChecked(checked);
            setParentChanges((current) => [...current, `Checkbox: ${checked}`]);
          }}
        />
        <Switch
          name="switch"
          aria-label="Parent uncontrolled switch"
          onCheckedChange={(checked) => {
            setParentChanges((current) => [...current, `Switch: ${checked}`]);
          }}
        />
        <output>Parent changes: {parentChanges.join(", ") || "none"}</output>
      </form>
      <style>{"@media (max-width: 640px) { .responsive-studies { direction: rtl; } }"}</style>
      {["Inherited", "Breakpoint", "Responsive CSS"].map((kind) => (
        <div
          key={kind}
          dir={kind === "Inherited" ? "rtl" : undefined}
          className={kind === "Responsive CSS" ? "responsive-studies" : undefined}
          style={{ width: 260 }}
        >
          <Carousel
            aria-label={kind + " case studies"}
            opts={
              kind === "Breakpoint"
                ? { breakpoints: { "(min-width: 701px)": { direction: "rtl" } } }
                : undefined
            }
          >
            <CarouselContent>
              <CarouselItem aria-label="First study">
                <div className="p-4">First case study</div>
              </CarouselItem>
              <CarouselItem aria-label="Second study">
                <div className="p-4">Second case study</div>
              </CarouselItem>
              <CarouselItem aria-label="Third study">
                <div className="p-4">Third case study</div>
              </CarouselItem>
            </CarouselContent>
            <CarouselNext />
          </Carousel>
        </div>
      ))}
      <DataTableDemo />
      <ContextMenuDemo />
    </main>
  );
}
