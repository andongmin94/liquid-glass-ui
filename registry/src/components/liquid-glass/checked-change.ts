import type { ChangeEvent, ChangeEventHandler } from "react";

export function commitCheckedChange(
  event: ChangeEvent<HTMLInputElement>,
  onChange?: ChangeEventHandler<HTMLInputElement>,
  onCheckedChange?: (checked: boolean) => void,
) {
  const input = event.currentTarget;
  const proposed = input.checked;
  if (!event.nativeEvent.defaultPrevented) onChange?.(event);
  if (event.nativeEvent.defaultPrevented) {
    // The browser reverts a canceled click after React has tracked the proposed
    // value. Restore it through the input setter so the next change is observed.
    input.checked = !proposed;
    return false;
  }
  onCheckedChange?.(input.checked);
  return true;
}
