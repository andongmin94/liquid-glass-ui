"use client";

import * as React from "react";
import * as Combobox from "../../components/liquid-glass/combobox";

export default function ComboboxDemo() {
  const id = React.useId();
  return <div className="w-full max-w-xs"><Combobox.Combobox items={["Busan", "London", "Seoul", "Tokyo", "San Francisco · Pacific time"]}>
    <label className="mb-2 block w-fit rounded-md bg-[var(--lg-surface)] px-2 py-0.5 text-sm font-semibold" htmlFor={id}>Search time zones</label>
    <Combobox.ComboboxInput id={id} placeholder="Search by city…" autoComplete="off" />
    <Combobox.ComboboxContent><Combobox.ComboboxEmpty>No matching cities.</Combobox.ComboboxEmpty><Combobox.ComboboxList>{(city: string) => <Combobox.ComboboxItem key={city} value={city}>{city}</Combobox.ComboboxItem>}</Combobox.ComboboxList></Combobox.ComboboxContent>
  </Combobox.Combobox></div>;
}
