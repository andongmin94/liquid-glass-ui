/*
 * Portions adapted from shadcn/ui: https://github.com/shadcn-ui/ui
 *
 * MIT License
 *
 * Copyright (c) 2023 shadcn
 * Copyright (c) 2026 andongmin94
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

"use client";

import * as React from "react";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";

import { Button } from "./button";
import { cn } from "./component-utils";

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];

type CarouselProps = {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  orientation?: "horizontal" | "vertical";
  setApi?: (api: CarouselApi) => void;
};

type CarouselContextValue = {
  direction: "ltr" | "rtl";
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: ReturnType<typeof useEmblaCarousel>[1];
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);
  if (!context) throw new Error("useCarousel must be used within a <Carousel />");
  return context;
}

function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  dir,
  onKeyDown,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const [viewport, setViewport] = React.useState<HTMLElement | null>(null);
  const [inheritedDirection, setInheritedDirection] = React.useState<"ltr" | "rtl">("ltr");
  const [mediaDirection, setMediaDirection] = React.useState<"ltr" | "rtl">();
  const layoutDirection = mediaDirection ?? opts?.direction ?? dir;
  const direction =
    layoutDirection === "rtl" || layoutDirection === "ltr" ? layoutDirection : inheritedDirection;
  const reducedMotion = "(prefers-reduced-motion: reduce)";
  // Apply direction to the DOM before Embla measures the slides. Other
  // breakpoint options keep Embla's own media-query handling.
  const breakpoints = Object.fromEntries(
    Object.entries(opts?.breakpoints ?? {}).map(
      ([query, { direction: _direction, ...options }]) => [query, options],
    ),
  );
  const [emblaRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
      direction,
      breakpoints: {
        ...breakpoints,
        [reducedMotion]: { duration: 0, ...breakpoints[reducedMotion] },
      },
    },
    plugins,
  );
  const carouselRef = React.useCallback(
    (node: HTMLElement | null) => {
      setViewport(node);
      emblaRef(node);
    },
    [emblaRef],
  );

  React.useLayoutEffect(() => {
    const view = viewport?.ownerDocument.defaultView;
    if (!view) return;
    const queries = Object.entries(opts?.breakpoints ?? {}).flatMap(([query, options]) =>
      options.direction ? [{ media: view.matchMedia(query), direction: options.direction }] : [],
    );
    // Later matching breakpoints take precedence, as they do in Embla.
    queries.reverse();
    const sync = () => setMediaDirection(queries.find(({ media }) => media.matches)?.direction);
    sync();
    queries.forEach(({ media }) => media.addEventListener("change", sync));
    return () => queries.forEach(({ media }) => media.removeEventListener("change", sync));
  }, [viewport, opts?.breakpoints]);

  React.useLayoutEffect(() => {
    if (!viewport || layoutDirection === "ltr" || layoutDirection === "rtl") return;
    const view = viewport.ownerDocument.defaultView;
    if (!view) return;

    const syncDirection = () =>
      setInheritedDirection(view.getComputedStyle(viewport).direction === "rtl" ? "rtl" : "ltr");
    syncDirection();
    const observer = new MutationObserver(syncDirection);
    for (let ancestor: HTMLElement | null = viewport; ancestor; ancestor = ancestor.parentElement) {
      observer.observe(ancestor, { attributes: true, attributeFilter: ["dir", "class", "style"] });
    }
    view.addEventListener("resize", syncDirection);
    return () => {
      view.removeEventListener("resize", syncDirection);
      observer.disconnect();
    };
  }, [viewport, layoutDirection]);

  const subscribe = React.useCallback(
    (onChange: () => void) => {
      api?.on("select", onChange).on("reInit", onChange);
      return () => {
        api?.off("select", onChange).off("reInit", onChange);
      };
    },
    [api],
  );
  const canScrollPrev = React.useSyncExternalStore(
    subscribe,
    () => api?.canScrollPrev() ?? false,
    () => false,
  );
  const canScrollNext = React.useSyncExternalStore(
    subscribe,
    () => api?.canScrollNext() ?? false,
    () => false,
  );

  const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = React.useCallback(() => api?.scrollNext(), [api]);

  React.useEffect(() => {
    if (api && setApi) setApi(api);
  }, [api, setApi]);

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement;
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.nativeEvent.isComposing ||
        target.closest('[data-slot="carousel"]') !== event.currentTarget ||
        (target !== event.currentTarget &&
          !target.matches('[data-slot="carousel-previous"], [data-slot="carousel-next"]'))
      )
        return;

      const rtl = direction === "rtl";
      const previousKey =
        orientation === "horizontal" ? (rtl ? "ArrowRight" : "ArrowLeft") : "ArrowUp";
      const nextKey =
        orientation === "horizontal" ? (rtl ? "ArrowLeft" : "ArrowRight") : "ArrowDown";
      if (event.key === previousKey) {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === nextKey) {
        event.preventDefault();
        scrollNext();
      }
    },
    [direction, orientation, scrollNext, scrollPrev],
  );

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api,
        direction,
        opts,
        plugins,
        orientation,
        setApi,
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        data-lq=""
        data-slot="carousel"
        role="region"
        dir={layoutDirection}
        aria-roledescription="carousel"
        onKeyDown={(event) => {
          onKeyDown?.(event);
          handleKeyDown(event);
        }}
        className={cn("relative min-w-0", className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, orientation } = useCarousel();
  return (
    <div ref={carouselRef} data-lq="" data-slot="carousel-content" className="overflow-hidden">
      <div
        className={cn("flex", orientation === "horizontal" ? "-ms-4" : "-mt-4 flex-col", className)}
        {...props}
      />
    </div>
  );
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  const { orientation } = useCarousel();
  return (
    <div
      data-lq=""
      data-slot="carousel-item"
      role="group"
      aria-roledescription="slide"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "ps-4" : "pt-4",
        className,
      )}
      {...props}
    />
  );
}

type CarouselButtonProps = React.ComponentProps<typeof Button> & {
  label?: string;
};

function CarouselPrevious({
  children,
  className,
  label = "Previous slide",
  variant = "soft",
  size = "icon",
  disabled,
  "aria-disabled": ariaDisabled,
  onClick,
  ...props
}: CarouselButtonProps) {
  const { direction, orientation, scrollPrev, canScrollPrev } = useCarousel();
  return (
    <Button
      data-lq=""
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      aria-label={label}
      className={cn(
        "absolute! z-10 size-10",
        orientation === "horizontal"
          ? "start-2 top-[calc(50%-1.25rem)]"
          : "top-2 left-[calc(50%-1.25rem)]",
        className,
      )}
      disabled={disabled}
      aria-disabled={!canScrollPrev || ariaDisabled}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) scrollPrev();
      }}
      {...props}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          className={orientation === "horizontal" && direction === "rtl" ? "rotate-180" : undefined}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={orientation === "horizontal" ? "m14 6-6 6 6 6" : "m6 14 6-6 6 6"} />
        </svg>
      )}
    </Button>
  );
}

function CarouselNext({
  children,
  className,
  label = "Next slide",
  variant = "soft",
  size = "icon",
  disabled,
  "aria-disabled": ariaDisabled,
  onClick,
  ...props
}: CarouselButtonProps) {
  const { direction, orientation, scrollNext, canScrollNext } = useCarousel();
  return (
    <Button
      data-lq=""
      data-slot="carousel-next"
      variant={variant}
      size={size}
      aria-label={label}
      className={cn(
        "absolute! z-10 size-10",
        orientation === "horizontal"
          ? "end-2 top-[calc(50%-1.25rem)]"
          : "bottom-2 left-[calc(50%-1.25rem)]",
        className,
      )}
      disabled={disabled}
      aria-disabled={!canScrollNext || ariaDisabled}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) scrollNext();
      }}
      {...props}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          className={orientation === "horizontal" && direction === "rtl" ? "rotate-180" : undefined}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={orientation === "horizontal" ? "m10 6 6 6-6 6" : "m6 10 6 6 6-6"} />
        </svg>
      )}
    </Button>
  );
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
};
