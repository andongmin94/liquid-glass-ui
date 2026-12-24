"use client";

import { PreviewControls } from "./preview-controls";

import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { CatalogView } from "./catalog-view";
import { run } from "./catalog-data";
import {
  GlassSurface,
  GlassTheme,
  type GlassTokens,
} from "@liquid-glass/registry/components/glass-theme";
import { Slider } from "@liquid-glass/registry/components/slider";
import { CopyBlock } from "./doc-surfaces";

const finishes = [
  { name: "Clear", blur: 3, opacity: 18 },
  { name: "Frosted", blur: 14, opacity: 54 },
  { name: "Satin", blur: 24, opacity: 76 },
];

function MaterialStudio() {
  const [blur, setBlur] = useState(finishes[1].blur);
  const [opacity, setOpacity] = useState(finishes[1].opacity);
  const tokens: GlassTokens = {
    "--lg-opacity": opacity + "%",
    "--lg-blur": blur + "px",
    "--lg-radius": "22px",
    "--lg-surface": "#e0efff",
    "--lg-foreground": "#092047",
    "--lg-accent": "#124ec1",
  };
  return (
    <GlassTheme mode="light" className="studio-theme" style={tokens}>
      <GlassSurface className="optics-panel">
        <div className="optics-title">
          <SlidersHorizontal size={18} aria-hidden="true" />
          <h2>Material studio</h2>
          <a
            href="/theme"
            aria-label="Open the full theme workbench"
            title="Open the full theme workbench"
          >
            <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="optics-presets" role="group" aria-label="Glass finish">
          {finishes.map((finish) => (
            <button
              key={finish.name}
              type="button"
              aria-pressed={blur === finish.blur && opacity === finish.opacity}
              onClick={() => {
                setBlur(finish.blur);
                setOpacity(finish.opacity);
              }}
            >
              {finish.name}
            </button>
          ))}
        </div>
        <div className="optics-slider">
          <div>
            <span>Backdrop blur</span>
            <output>{blur} px</output>
          </div>
          <Slider
            min={0}
            max={32}
            value={blur}
            onValueChange={setBlur}
            thumbLabels={["Backdrop blur"]}
            getAriaValueText={(value) => value + " pixels"}
          />
        </div>
        <div className="optics-slider">
          <div>
            <span>Surface opacity</span>
            <output>{opacity}%</output>
          </div>
          <Slider
            min={0}
            max={100}
            value={opacity}
            onValueChange={setOpacity}
            thumbLabels={["Surface opacity"]}
            getAriaValueText={(value) => value + " percent"}
          />
        </div>
      </GlassSurface>
    </GlassTheme>
  );
}

export default function Home() {
  return (
    <main id="main" className="site-wrap home">
      <section className="optical-hero">
        <img
          className="optical-photo"
          src="/optical-glass.webp"
          alt=""
          data-glisse-backdrop=""
          width="1680"
          height="700"
          fetchPriority="high"
        />
        <div className="optical-copy">
          <p className="hero-context">
            React <span>/</span> shadcn registry
          </p>
          <h1>
            Liquid <span>Glass</span> UI
          </h1>
          <p className="optical-intro">
            Glass controls, charts and complete screens for React. Preview the material, then
            install the source in your project.
          </p>
          <div className="optical-actions">
            <a href="#catalog">
              Explore the library <ArrowDown size={16} />
            </a>
            <a href="#installation">
              Install <ArrowRight size={16} />
            </a>
          </div>
        </div>
        <PreviewControls>
          <MaterialStudio />
        </PreviewControls>
      </section>
      <CatalogView home />
      <section className="home-install" id="installation">
        <div>
          <h2>Add your first component</h2>
          <p>Run this in a Next.js or Vite project with shadcn initialized.</p>
        </div>
        <CopyBlock text={run("button")} label="Copy Button install command" />
      </section>
    </main>
  );
}
