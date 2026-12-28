import { useRef, useState } from "react";
import { AnalyticsTemplate } from "@liquid-glass/registry/components/templates/template-analytics";
import {
  BlogTemplate,
  type BlogPost,
} from "@liquid-glass/registry/components/templates/template-blog";
import { CmsTemplate } from "@liquid-glass/registry/components/templates/template-cms";
import { DashboardTemplate } from "@liquid-glass/registry/components/templates/template-dashboard";
import { DataManagerTemplate } from "@liquid-glass/registry/components/templates/template-data-manager";
import { LinkHubTemplate } from "@liquid-glass/registry/components/templates/template-link-hub";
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
  ...original,
  slug: "schedule",
  title: "Release schedule",
  topic: "Planning",
  published: "2026-10-04T23:50:00Z",
};
const correction: BlogPost = {
  ...original,
  title: "Updated release trace",
  sections: [{ heading: "In practice", paragraphs: ["The corrected instructions."] }],
};
const archive = [
  original,
  latest,
  ...[1, 2, 3].map((day) => ({
    ...original,
    slug: `archive-${day}`,
    title: `Archive note ${day}`,
    published: `2026-10-0${day}`,
  })),
];
const tasks = ["First task", "Second task", "Last task"].map((title) => ({
  id: title,
  title,
  group: "Delivery",
  owner: "Lee",
  done: false,
}));
const concurrentTasks = [
  ...Array.from({ length: 6 }, (_, index) => ({
    ...tasks[0],
    id: `finished-${index + 1}`,
    title: `Finished ${index + 1}`,
    done: true,
  })),
  { ...tasks[0], id: "incoming", title: "Incoming" },
];
const records = [
  { date: "2026-09-30", channel: "Email", revenue: 1.005, target: 1, visits: 10, converted: 1 },
  { date: "2026-10-01", channel: "Email", revenue: 1.005, target: 1, visits: 10, converted: 1 },
  { date: "2026-10-02", channel: "Email", revenue: 0.1, target: 19.99, visits: 5, converted: 1 },
  { date: "2026-10-02", channel: "Direct", revenue: 0.2, target: 0.1, visits: 10, converted: 1 },
  { date: "2026-10-03", channel: "Email", revenue: 0.3, target: 0.1, visits: 5, converted: 1 },
  { date: "2026-10-03", channel: "Direct", revenue: 0, target: 0.2, visits: 10, converted: 1 },
];
const directory = Array.from({ length: 6 }, (_, index) => ({
  id: String(index),
  name: `Item ${index}`,
  owner: "Lee",
  status: "Active" as const,
  updated: "2026-10-01",
}));
const periods = ["September", "October"].map((label, index) => ({
  label,
  data: [{ label, revenue: index + 1, target: 3 }],
}));

export default function TemplatesFixture() {
  const [posts, setPosts] = useState([original, latest]);
  const [csv, setCsv] = useState("");
  const [reportRows, setReportRows] = useState(records);
  const [concurrent, setConcurrent] = useState(false);
  const [refreshed, setRefreshed] = useState(false);
  const [articleSaves, setArticleSaves] = useState(0);
  const rejectSave = useRef<() => void>(null);
  const pending = useRef(new Map<string, () => void>());
  function resolveSave(id = pending.current.keys().next().value) {
    if (id === undefined) return;
    const resolve = pending.current.get(id);
    pending.current.delete(id);
    resolve?.();
  }

  return (
    <>
      <section aria-label="Blog fixture">
        <button type="button" onClick={() => setPosts([correction, latest])}>
          Publish correction
        </button>
        <button type="button" onClick={() => setPosts([latest])}>
          Withdraw article
        </button>
        <button type="button" onClick={() => setPosts(archive)}>
          Publish archive
        </button>
        <button type="button" onClick={() => setPosts(archive.slice(0, 4))}>
          Trim archive
        </button>
        <BlogTemplate posts={posts} />
      </section>
      <section aria-label="Dashboard fixture">
        <button type="button" onClick={() => resolveSave()}>
          Resolve task save
        </button>
        <button type="button" onClick={() => setConcurrent(true)}>
          Load concurrent tasks
        </button>
        <button type="button" onClick={() => resolveSave("finished-6")}>
          Resolve finished task save
        </button>
        <button type="button" onClick={() => resolveSave("incoming")}>
          Resolve incoming task save
        </button>
        <DashboardTemplate
          key={String(concurrent)}
          initialTasks={concurrent ? concurrentTasks : tasks}
          onTaskChange={(task) =>
            new Promise<void>((resolve) => {
              pending.current.set(task.id, resolve);
            })
          }
        />
      </section>
      <section aria-label="Analytics fixture">
        <button
          type="button"
          onClick={() => setReportRows([...records, { ...records[0], date: "2026-02-30" }])}
        >
          Import impossible date
        </button>
        <button
          type="button"
          onClick={() => setReportRows([...records, { ...records[0], visits: 2, converted: 13 }])}
        >
          Import invalid counts
        </button>
        <button
          type="button"
          onClick={() => setReportRows([{ ...records[0], date: "2024-02-29T23:15:00-02:00" }])}
        >
          Import timestamp
        </button>
        <AnalyticsTemplate records={reportRows} locale="de-DE" onExport={setCsv} />
        <output aria-label="Exported CSV">{csv}</output>
      </section>
      <section aria-label="CMS fixture">
        <button type="button" onClick={() => rejectSave.current?.()}>
          Reject save
        </button>
        <output aria-label="Save attempts">{articleSaves}</output>
        <CmsTemplate
          onSave={(draft) => {
            setArticleSaves((count) => count + 1);
            if (!articleSaves)
              return new Promise((_, reject) => {
                rejectSave.current = reject;
              });
            return { ...draft, id: draft.id ?? "created" };
          }}
        />
      </section>
      <section aria-label="Records fixture">
        <DataManagerTemplate
          initialRecords={directory}
          onSave={(draft) => ({ ...draft, id: "added", updated: "2026-10-02" })}
        />
      </section>
      <section aria-label="Refresh fixture">
        <button type="button" onClick={() => setRefreshed(true)}>
          Refresh data
        </button>
        <LinkHubTemplate
          profile={{
            name: "Lee",
            initials: "L",
            bio: "Editor",
            email: refreshed ? "new@example.org" : "lee@example.org",
          }}
          destinations={
            refreshed
              ? [
                  {
                    id: "contact",
                    group: "Team",
                    label: "Write to the team",
                    description: "Email",
                    href: "mailto:team@example.org",
                  },
                ]
              : undefined
          }
        />
        <ChartRevenueTarget
          title="Sales report"
          groups={refreshed ? [...periods].reverse() : periods}
        />
      </section>
      <ChartRevenueTarget
        currency="KWD"
        title="Standalone revenue chart"
        data={[
          { label: "Match", revenue: 0.3, target: 0.1 + 0.2 },
          { label: "Short", revenue: 0.299, target: 0.3 },
          { label: "Over", revenue: 0.301, target: 0.3 },
        ]}
      />
    </>
  );
}
