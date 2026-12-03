"use client";

import * as React from "react";
import * as Calendar from "../../components/liquid-glass/calendar";

export default function CalendarDemo() {
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 11, 3));
  return <Calendar.Calendar mode="single" selected={day} onSelect={setDay} defaultMonth={new Date(2026, 11)} footer={day ? day.toLocaleDateString() : "Select a date"} />;
}
