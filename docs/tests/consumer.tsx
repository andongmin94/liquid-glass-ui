import { createRoot } from "react-dom/client";
import { GlassTheme } from "@liquid-glass/registry/components/glass-theme";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@liquid-glass/registry/components/popover";
import { ChartReleaseActivity } from "@liquid-glass/registry/components/charts/chart-release-activity";
import { ChartChannel } from "@liquid-glass/registry/components/charts/chart-channel";
import Controls from "./controls";
import Templates from "./templates";
import "../src/site.css";

function ThemeConsumer() {
  return <>
    <style>{`
      .consumer-panel { display: grid; min-height: 180px; border: 8px solid navy; }
      main .consumer-panel { --lg-accent: #ff0050; }
      @media (max-width: 640px) { main .consumer-panel { --lg-accent: #1457d3; } }
      .consumer-panel [data-slot="popover-title"] { font-weight: 800; }
    `}</style>
    <main><GlassTheme className="consumer-panel">
      <Popover>
        <PopoverTrigger>Preferences</PopoverTrigger>
        <PopoverContent><PopoverTitle>Notification settings</PopoverTitle></PopoverContent>
      </Popover>
    </GlassTheme></main>
  </>;
}

function Charts() {
  return <GlassTheme>
    <ChartReleaseActivity data={[{ release: "1.0", installs: 4, updates: 1 }]} />
    <ChartChannel />
  </GlassTheme>;
}

const cases = { controls: Controls, templates: Templates, theme: ThemeConsumer, charts: Charts };
const name = new URLSearchParams(location.search).get("case");
if (!name || !Object.hasOwn(cases, name)) throw new Error("Unknown consumer example");
const Example = cases[name as keyof typeof cases];
createRoot(document.getElementById("root")!).render(<Example />);
