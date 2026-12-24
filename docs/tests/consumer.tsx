import { createRoot } from "react-dom/client";
import { Button } from "@liquid-glass/registry/components/button";
import { GlassTheme } from "@liquid-glass/registry/components/glass-theme";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@liquid-glass/registry/components/popover";
import { ChartReleaseActivity } from "@liquid-glass/registry/components/charts/chart-release-activity";
import { ChartChannel } from "@liquid-glass/registry/components/charts/chart-channel";
import Controls from "./controls";
import Templates from "./templates";
import "../src/app.css";

function ThemeConsumer() {
  return (
    <>
      <style>{`
      .consumer-panel { display: grid; min-height: 180px; border: 8px solid navy; }
      main .consumer-panel { --lg-accent: #ff0050; --lg-font-sans: serif; }
      @media (max-width: 640px) { main .consumer-panel { --lg-accent: #1457d3; } }
      .consumer-panel [data-slot="popover-title"] { font-weight: 800; }
    `}</style>
      <main>
        <div style={{ fontFamily: "monospace" }}>
          <button type="button">Host button</button>
          <Button>Standalone button</Button>
        </div>
        <GlassTheme className="consumer-panel">
          <Popover>
            <PopoverTrigger>Preferences</PopoverTrigger>
            <PopoverContent>
              <PopoverTitle>Notification settings</PopoverTitle>
            </PopoverContent>
          </Popover>
        </GlassTheme>
      </main>
    </>
  );
}

function Charts() {
  return (
    <GlassTheme>
      <ChartReleaseActivity
        groups={[
          { label: "Single", data: [{ release: "1.0", installs: 4, updates: 1 }] },
          {
            label: "Sparse",
            data: [
              { release: "First", installs: 4, updates: 6 },
              { release: "Quiet", installs: 0, updates: 0 },
              { release: "Last", installs: 9, updates: 1 },
            ],
          },
        ]}
      />
      <ChartChannel />
      <div style={{ paddingInline: 24 }}>
        <ChartChannel
          title="Mobile traffic"
          data={[{ channel: "모바일앱신규사용자추천채널가입이벤트", visits: 40, converted: 5 }]}
        />
      </div>
    </GlassTheme>
  );
}

const cases = { controls: Controls, templates: Templates, theme: ThemeConsumer, charts: Charts };
const name = new URLSearchParams(location.search).get("case");
if (!name || !Object.hasOwn(cases, name)) throw new Error("Unknown consumer example");
const Example = cases[name as keyof typeof cases];
createRoot(document.getElementById("root")!).render(<Example />);
