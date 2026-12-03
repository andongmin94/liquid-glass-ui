import type { HTMLAttributes, PointerEvent } from "react";

type TouchHandlers<T extends HTMLElement> = Pick<HTMLAttributes<T>,
  "onPointerDown" | "onPointerMove" | "onPointerUp" | "onPointerCancel" | "onPointerLeave" | "onLostPointerCapture">;

const pressed = "data-lq-touch-pressed";

// Touch doesn't reliably match :active during a hold on a composite item.
export function tactilePress<T extends HTMLElement>(handlers: TouchHandlers<T>): TouchHandlers<T> {
  function clear(event: PointerEvent<T>) {
    if (event.pointerType === "touch") event.currentTarget.removeAttribute(pressed);
  }

  return {
    onPointerDown(event) {
      handlers.onPointerDown?.(event);
      if (event.pointerType === "touch" && event.isPrimary &&
        !event.currentTarget.matches(":disabled, [data-disabled]:not([data-disabled='false']), [aria-disabled='true']")) {
        event.currentTarget.setAttribute(pressed, "");
      }
    },
    onPointerMove(event) {
      handlers.onPointerMove?.(event);
      if (event.pointerType !== "touch" || !event.currentTarget.hasAttribute(pressed)) return;
      const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) clear(event);
    },
    onPointerUp(event) { clear(event); handlers.onPointerUp?.(event); },
    onPointerCancel(event) { clear(event); handlers.onPointerCancel?.(event); },
    onPointerLeave(event) { clear(event); handlers.onPointerLeave?.(event); },
    onLostPointerCapture(event) { clear(event); handlers.onLostPointerCapture?.(event); },
  };
}
