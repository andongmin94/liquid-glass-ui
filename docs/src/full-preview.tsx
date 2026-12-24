"use client";

import { PreviewControls } from "./preview-controls";

import { lazy } from "react";
import { GlassTheme } from "@liquid-glass/registry/components/glass-theme";
import { templateExamples } from "./demos/templates";

// Keep the server-rendered layout styled while the browser loads just the
// requested template. Interactive overlays load with the controls that open them.
import "@liquid-glass/registry/components/component-materials.css";
import "@liquid-glass/registry/components/control-state.css";
import "@liquid-glass/registry/components/templates/template.css";
import "@liquid-glass/registry/components/templates/dashboard.css";
import "@liquid-glass/registry/components/templates/landing.css";
import "@liquid-glass/registry/components/templates/portfolio.css";
import "@liquid-glass/registry/components/templates/editorial.css";
import "@liquid-glass/registry/components/charts/chart.css";

const screens = Object.fromEntries(
  Object.entries(templateExamples).map(([slug, example]) => [
    slug,
    lazy(async () => ({ default: await example.load() })),
  ]),
);

export function FullPreview({ slug }: { slug: string }) {
  const Screen = screens[slug];
  return (
    <GlassTheme className="fullscreen-preview">
      <PreviewControls>
        <Screen />
      </PreviewControls>
    </GlassTheme>
  );
}
