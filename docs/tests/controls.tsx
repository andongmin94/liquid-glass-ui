import { useState } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext } from "@liquid-glass/registry/components/carousel";
import { Checkbox } from "@liquid-glass/registry/components/checkbox";
import { Switch } from "@liquid-glass/registry/components/switch";

export default function Controls() {
  const [locked, setLocked] = useState(true);
  const [changes, setChanges] = useState<string[]>([]);
  const record = (name: string) => (checked: boolean) => setChanges(current => [...current, `${name}: ${checked}`]);

  return <main>
    <form aria-label="Preference controls" className="flex items-center gap-4">
      <Checkbox aria-label="Locked checkbox" defaultChecked name="checkbox" readOnly={locked} onCheckedChange={record("Checkbox")} />
      <Switch aria-label="Locked switch" defaultChecked name="switch" readOnly={locked} onCheckedChange={record("Switch")} />
      <Checkbox aria-label="Cancel checkbox change" onChange={event => { if (locked) event.preventDefault(); }} onCheckedChange={record("Guarded checkbox")} />
      <Switch aria-label="Cancel switch change" onChange={event => { if (locked) event.preventDefault(); }} onCheckedChange={record("Guarded switch")} />
      <button type="button" onClick={() => setLocked(false)}>Allow editing</button>
      <output>Changes: {changes.join(", ") || "none"}</output>
    </form>
    <div dir="rtl" style={{ width: 260 }}>
      <Carousel aria-label="RTL case studies">
        <CarouselContent>
          <CarouselItem aria-label="First study"><div className="p-4">First case study</div></CarouselItem>
          <CarouselItem aria-label="Second study"><div className="p-4">Second case study</div></CarouselItem>
          <CarouselItem aria-label="Third study"><div className="p-4">Third case study</div></CarouselItem>
        </CarouselContent>
        <CarouselNext />
      </Carousel>
    </div>
  </main>;
}
