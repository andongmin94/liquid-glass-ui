"use client";

import { createContext, useContext, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Glass } from "glisse";
import "./glass.css";

export type GlassMode = "light" | "dark" | "system";
export type GlassTokens = CSSProperties & { [key: `--lg-${string}`]: string | number };

interface GlassThemeProps extends Omit<ComponentProps<"div">, "style"> {
  mode?: GlassMode;
  style?: GlassTokens;
}

const PortalContext = createContext<HTMLDivElement | undefined>(undefined);

/** Container for Base UI, Radix or custom portals inside a GlassTheme. */
export function useGlassPortal() {
  return useContext(PortalContext);
}

/**
 * Isolate theme tokens and preserve them on overlays mounted under document.body.
 * A token class on this container also applies to its portal host.
 */
export function GlassTheme({ children, className, mode = "system", ref, style, ...props }: GlassThemeProps) {
  const source = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [portal, setPortal] = useState<HTMLDivElement | null>(null);
  const inheritedPortal = useGlassPortal();

  useImperativeHandle(ref, () => source.current!, []);
  useEffect(() => setMounted(true), []);
  // A body-level portal loses the font inherited from the application's layout.
  useLayoutEffect(() => {
    if (portal && source.current) {
      portal.style.setProperty("--lq-source-font", getComputedStyle(source.current).fontFamily);
    }
  });

  const portalTokens = Object.fromEntries(
    Object.entries(style ?? {}).filter(([property]) => property.startsWith("--lg-")),
  ) as CSSProperties;

  return (
    <PortalContext.Provider value={portal ?? inheritedPortal}>
      <div {...props} ref={source} className={className} data-lq-theme={mode} style={style}>
        {children}
      </div>
      {mounted && createPortal(
        <div className={className} data-lq-portal="" data-lq-theme={mode} ref={setPortal} style={portalTokens} />,
        document.body,
      )}
    </PortalContext.Provider>
  );
}

export function GlassSurface({ variant = "regular", className, ...props }: ComponentProps<typeof Glass>) {
  // The regular Glisse preset hardcodes its blur on the element.
  return <Glass {...props} variant={variant === "regular" ? undefined : variant} className={`lq-glass-surface ${className ?? ""}`} data-lq="" />;
}
