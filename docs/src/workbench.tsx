"use client";

import { PreviewControls } from "./preview-controls";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@liquid-glass/registry/components/button";
import {
  GlassSurface,
  GlassTheme,
  type GlassMode,
  type GlassTokens,
} from "@liquid-glass/registry/components/glass-theme";
import { run } from "./catalog-data";
import { CopyBlock, MaterialStage } from "./doc-surfaces";

type WorkbenchValues = {
  accent: string;
  opacity: number;
  blur: number;
  border: string;
  radius: number;
  shadow: number;
  motion: number;
};
const lightDefaults: WorkbenchValues = {
  accent: "#145bdb",
  opacity: 66,
  blur: 14,
  border: "#7187a8",
  radius: 14,
  shadow: 14,
  motion: 220,
};
const darkDefaults = {
  ...lightDefaults,
  accent: "#86bcff",
  border: "#617fa8",
  opacity: 80,
  shadow: 36,
};

function accentText(hex: string) {
  const luminance = [0.2126, 0.7152, 0.0722].reduce((sum, weight, i) => {
    const channel = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
    return (
      sum + weight * (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
    );
  }, 0);
  return luminance > 0.179 ? "#000" : "#fff";
}

export default function Workbench({ mode }: { mode: GlassMode }) {
  const [edits, setEdits] = useState<Partial<WorkbenchValues>>({});
  const values = { ...(mode === "dark" ? darkDefaults : lightDefaults), ...edits };
  const shadowColor = mode === "dark" ? "0 0 0" : "20 64 142";
  const [saved, setSaved] = useState(false);
  const tokens = {
    "--lg-accent": values.accent,
    "--lg-accent-foreground":
      values.accent === darkDefaults.accent ? "#071c39" : accentText(values.accent),
    "--lg-opacity": `${values.opacity}%`,
    "--lg-blur": `${values.blur}px`,
    "--lg-border": values.border,
    "--lg-radius": `${values.radius}px`,
    "--lg-shadow": `0 12px 35px rgb(${shadowColor} / ${values.shadow}%)`,
    "--lg-shadow-color": `rgb(${shadowColor} / ${values.shadow}%)`,
    "--lg-motion": `${values.motion}ms`,
  } as GlassTokens;
  const css = `.my-glass-theme {\n${Object.entries(tokens)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join("\n")}\n}`;
  const controls = [
    { key: "opacity", title: "Surface opacity", unit: "%", min: 0, max: 100 },
    { key: "blur", title: "Backdrop blur", unit: "px", min: 0, max: 36 },
    { key: "radius", title: "Corner radius", unit: "px", min: 0, max: 44 },
    { key: "shadow", title: "Shadow opacity", unit: "%", min: 0, max: 55 },
    { key: "motion", title: "Motion duration", unit: "ms", min: 0, max: 600 },
  ] as const;
  return (
    <main className="site-wrap directory" id="main">
      <div className="directory-head">
        <span className="category-icon category-components">
          <SlidersHorizontal size={25} />
        </span>
        <h1>Theme workbench</h1>
        <p>Tune the material and copy its scoped CSS for your app.</p>
      </div>
      <PreviewControls>
        <div className="theme-grid">
          <section className="theme-controls" aria-label="Theme tokens">
            {(["accent", "border"] as const).map((key) => (
              <label key={key}>
                {key === "accent" ? "Accent color" : "Border color"}
                <input
                  type="color"
                  value={values[key]}
                  onChange={(event) => setEdits({ ...edits, [key]: event.target.value })}
                />
              </label>
            ))}
            {controls.map(({ key, title, unit, min, max }) => (
              <label key={key}>
                {title}
                <span className="token-value" aria-hidden="true">
                  {values[key]}
                  {unit}
                </span>
                <input
                  type="range"
                  aria-label={title}
                  min={min}
                  max={max}
                  value={values[key]}
                  onChange={(event) => setEdits({ ...edits, [key]: event.target.valueAsNumber })}
                />
              </label>
            ))}
            <button type="button" className="secondary-action" onClick={() => setEdits({})}>
              Reset tokens
            </button>
          </section>
          <div className="theme-result">
            <MaterialStage scene>
              <GlassTheme mode={mode} style={mode === "system" ? undefined : tokens}>
                <GlassSurface className="workbench-sample">
                  <span className="workbench-label">Theme preview</span>
                  <h2>Workspace settings</h2>
                  <label>
                    Workspace name
                    <input defaultValue="Northstar 서울" onChange={() => setSaved(false)} />
                  </label>
                  <Button
                    variant="primary"
                    className="workbench-action"
                    complete={saved}
                    completeLabel="Saved"
                    onClick={() => setSaved(true)}
                  >
                    Save changes
                  </Button>
                </GlassSurface>
              </GlassTheme>
            </MaterialStage>
            <CopyBlock text={css} label="Copy theme CSS" />
          </div>
        </div>
      </PreviewControls>
      <section className="detail-section">
        <h2>Apply the theme</h2>
        <p>In a project set up with shadcn, install Button. It includes GlassTheme.</p>
        <CopyBlock label="Copy install command" text={run("button")} />
        <p>
          Paste the CSS above into your app’s stylesheet. Apply <code>my-glass-theme</code> to the
          container that should use these tokens.
        </p>
        <CopyBlock
          label="Copy theme example"
          text={`"use client";

import { useState } from "react";
import { Button } from "@/components/liquid-glass/button";
import { GlassTheme } from "@/components/liquid-glass/glass-theme";

export default function Bookmark() {
  const [saved, setSaved] = useState(false);
  return (
    <GlassTheme mode="${mode}" className="my-glass-theme">
      <Button variant="primary" aria-pressed={saved}
        complete={saved} completeLabel="Bookmarked"
        onClick={() => setSaved(value => !value)}>
        Bookmark
      </Button>
    </GlassTheme>
  );
}`}
        />
        <p>
          Set <code>--lg-font-sans</code> on the same class to use your app’s typeface for controls
          and their menus.
        </p>
      </section>
    </main>
  );
}
