import { useRef, useState } from "react";
import { AnalyticsTemplate } from "@liquid-glass/registry/components/templates/template-analytics";
import { BlogTemplate, type BlogPost } from "@liquid-glass/registry/components/templates/template-blog";
import { DashboardTemplate } from "@liquid-glass/registry/components/templates/template-dashboard";
import { ChartRevenueTarget } from "@liquid-glass/registry/components/charts/chart-revenue-target";

const original: BlogPost = {
  slug: "trace",
  title: "Reading the release trace",
  topic: "Observability",
  summary: "A field guide for reviews.",
  author: "Lee",
  published: "2026-10-05T00:10:00+05:00",
  readingMinutes: 2,
  sections: [{ heading: "In practice", paragraphs: ["The original instructions."] }],
};
const latest: BlogPost = {
  ...original, slug: "schedule", title: "Release schedule", topic: "Planning", published: "2026-10-04T23:50:00Z",
};
const correction: BlogPost = {
  ...original, title: "Updated release trace", sections: [{ heading: "In practice", paragraphs: ["The corrected instructions."] }],
};
const archive = [original, latest, ...[1, 2, 3].map(day => ({
  ...original, slug: `archive-${day}`, title: `Archive note ${day}`, published: `2026-10-0${day}`,
}))];
const tasks = ["First task", "Second task", "Last task"].map(title => ({
  id: title, title, group: "Delivery", owner: "Lee", done: false,
}));
const concurrentTasks = [
  ...Array.from({ length: 6 }, (_, index) => ({ ...tasks[0], id: `finished-${index + 1}`, title: `Finished ${index + 1}`, done: true })),
  { ...tasks[0], id: "incoming", title: "Incoming" },
];
const records = [
  { date: "2026-10-02", channel: "Email", revenue: .1, target: 19.99, visits: 5, converted: 1 },
  { date: "2026-10-02", channel: "Direct", revenue: .2, target: .1, visits: 10, converted: 1 },
  { date: "2026-10-03", channel: "Email", revenue: .3, target: .1, visits: 5, converted: 1 },
  { date: "2026-10-03", channel: "Direct", revenue: 0, target: .2, visits: 10, converted: 1 },
];

export default function TemplatesFixture() {
  const [posts, setPosts] = useState([original, latest]);
  const [csv, setCsv] = useState("");
  const [concurrent, setConcurrent] = useState(false);
  const pending = useRef(new Map<string, () => void>());
  function resolveSave(id = pending.current.keys().next().value) {
    if (id === undefined) return;
    const resolve = pending.current.get(id);
    pending.current.delete(id);
    resolve?.();
  }

  return <>
    <section aria-label="Blog fixture">
      <button type="button" onClick={() => setPosts([correction, latest])}>Publish correction</button>
      <button type="button" onClick={() => setPosts([latest])}>Withdraw article</button>
      <button type="button" onClick={() => setPosts(archive)}>Publish archive</button>
      <button type="button" onClick={() => setPosts(archive.slice(0, 4))}>Trim archive</button>
      <BlogTemplate posts={posts} />
    </section>
    <section aria-label="Dashboard fixture">
      <button type="button" onClick={() => resolveSave()}>Resolve task save</button>
      <button type="button" onClick={() => setConcurrent(true)}>Load concurrent tasks</button>
      <button type="button" onClick={() => resolveSave("finished-6")}>Resolve finished task save</button>
      <button type="button" onClick={() => resolveSave("incoming")}>Resolve incoming task save</button>
      <DashboardTemplate key={String(concurrent)} initialTasks={concurrent ? concurrentTasks : tasks}
        onTaskChange={task => new Promise<void>(resolve => { pending.current.set(task.id, resolve); })} />
    </section>
    <section aria-label="Analytics fixture">
      <AnalyticsTemplate records={records} locale="de-DE" onExport={setCsv} />
      <output aria-label="Exported CSV">{csv}</output>
    </section>
    <ChartRevenueTarget currency="KWD" title="Standalone revenue chart" data={[
      { label: "Match", revenue: .3, target: .1 + .2 },
      { label: "Short", revenue: .299, target: .3 },
      { label: "Over", revenue: .301, target: .3 },
    ]} />
  </>;
}
