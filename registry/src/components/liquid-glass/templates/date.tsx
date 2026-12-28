export function dateKey(timestamp: number) {
  return new Date(timestamp).toISOString().slice(0, 10);
}

export function parseTimestamp(value: string) {
  const date =
    /^(\d{4}-\d{2}-\d{2})(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2}))?$/.exec(
      value,
    )?.[1];
  if (!date) return null;
  const midnight = Date.parse(date);
  // Date.parse rolls February 30 into March. Validate the local date before applying the offset.
  if (!Number.isFinite(midnight) || dateKey(midnight) !== date) return null;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? timestamp : null;
}

// Missing dates follow dated rows for both sort directions.
export function compareDates(left: string, right: string, direction: number) {
  const a = parseTimestamp(left);
  const b = parseTimestamp(right);
  if (a === null) return b === null ? 0 : 1;
  if (b === null) return -1;
  return direction * (a - b);
}

export function TemplateDate({
  value,
  month = "long",
}: {
  value: string;
  month?: "long" | "short";
}) {
  const timestamp = parseTimestamp(value);
  if (timestamp === null) return <span>Date unavailable</span>;
  const label = new Intl.DateTimeFormat("en", {
    month,
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(timestamp);
  return <time dateTime={value}>{label}</time>;
}
