"use client";

import * as React from "react";
import * as DatePicker from "@liquid-glass/registry/components/date-picker";

export default function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 11, 3));
  return (
    <div className="w-full max-w-xs">
      <DatePicker.DatePicker label="Review date" value={date} onValueChange={setDate} />
    </div>
  );
}
