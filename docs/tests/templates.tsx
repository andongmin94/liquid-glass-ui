import { useRef, useState } from "react";
import { AnalyticsTemplate } from "@liquid-glass/registry/components/templates/template-analytics";
import { BlogTemplate, type BlogPost } from "@liquid-glass/registry/components/templates/template-blog";
import { DashboardTemplate } from "@liquid-glass/registry/components/templates/template-dashboard";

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
const tasks = ["First task", "Second task", "Last task"].map(title => ({
  id: title, title, group: "Delivery", owner: "Lee", done: false,
}));
const records = [
  { date: "2026-10-02", channel: "Email", revenue: .1, target: 19.99, visits: 5, converted: 1 },
  { date: "2026-10-02", channel: "Direct", revenue: .2, target: .1, visits: 10, converted: 1 },
];

export default function TemplatesFixture() {
  const [posts, setPosts] = useState([original, latest]);
  const [csv, setCsv] = useState("");
  const pending = useRef<(() => void) | null>(null);

  return <>
    <section aria-label="Blog fixture">
      <button type="button" onClick={() => setPosts([correction, latest])}>Publish correction</button>
      <button type="button" onClick={() => setPosts([latest])}>Withdraw article</button>
      <BlogTemplate posts={posts} />
    </section>
    <section aria-label="Dashboard fixture">
      <button type="button" onClick={() => {
        pending.current?.();
        pending.current = null;
      }}>Resolve task save</button>
      <DashboardTemplate initialTasks={tasks} onTaskChange={() => new Promise<void>(resolve => { pending.current = resolve; })} />
    </section>
    <section aria-label="Analytics fixture">
      <AnalyticsTemplate records={records} locale="de-DE" onExport={setCsv} />
      <output aria-label="Exported CSV">{csv}</output>
    </section>
  </>;
}
