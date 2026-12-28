"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import { Badge } from "../badge";
import { Button } from "../button";
import { Checkbox } from "../checkbox";
import { Input } from "../input";
import { Progress } from "../progress";
import { NativeSelect, NativeSelectOption } from "../select";
import { Empty, Pages, Panel, Workspace } from "./workspace";
import "./dashboard.css";

export type ProjectTask = {
  id: string;
  title: string;
  owner: string;
  group: string;
  done: boolean;
};
export type DashboardTemplateProps = {
  projectName?: string;
  initialTasks?: readonly ProjectTask[];
  onTaskChange?: (task: ProjectTask) => void | Promise<void>;
};

const demoTasks: ProjectTask[] = [
  { id: "LD-104", title: "Map the checkout journey", owner: "Inez", group: "Research", done: true },
  {
    id: "LD-108",
    title: "Prototype the renewal reminder",
    owner: "Owen",
    group: "Design",
    done: false,
  },
  {
    id: "LD-111",
    title: "Review empty and error states with support",
    owner: "Inez",
    group: "Design",
    done: false,
  },
  {
    id: "LD-112",
    title: "Publish button tokens to the registry",
    owner: "Nao",
    group: "Delivery",
    done: true,
  },
  {
    id: "LD-116",
    title: "Test keyboard navigation on the billing page",
    owner: "Owen",
    group: "Delivery",
    done: false,
  },
  {
    id: "LD-117",
    title: "Interview new workspace administrators",
    owner: "Inez",
    group: "Research",
    done: true,
  },
  {
    id: "LD-120",
    title: "Confirm the release notes with translators",
    owner: "Nao",
    group: "Delivery",
    done: false,
  },
];

const statusOptions = [
  { value: "all", label: "All tasks", option: "All statuses" },
  { value: "open", label: "Still open", option: "Open" },
  { value: "complete", label: "Completed", option: "Complete" },
] as const;
type TaskStatus = (typeof statusOptions)[number]["value"];

export function DashboardTemplate({
  projectName = "Launch dashboard",
  initialTasks = demoTasks,
  onTaskChange,
}: DashboardTemplateProps) {
  const queueId = useId();
  const progressId = useId();
  const pendingChanges = useRef(new Set<string>());
  const taskList = useRef<HTMLUListElement>(null);
  const searchField = useRef<HTMLInputElement>(null);
  const focusAfterSave = useRef<{ checkbox: HTMLInputElement; index: number } | null>(null);
  const [tasks, setTasks] = useState([...initialTasks]);
  const [changes, setChanges] = useState<ReadonlyMap<string, "saving" | "error">>(new Map());
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<TaskStatus>("all");
  const [workstream, setWorkstream] = useState<string>();
  const [page, setPage] = useState(0);
  const completed = tasks.filter((task) => task.done).length;
  const open = tasks.length - completed;
  const percent = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const groupCounts = new Map<string, { total: number; complete: number }>();
  for (const task of tasks) {
    const group = groupCounts.get(task.group) ?? { total: 0, complete: 0 };
    group.total += 1;
    group.complete += Number(task.done);
    groupCounts.set(task.group, group);
  }
  const search = query.trim().toLowerCase();
  const matches = tasks.filter((task) => {
    const matchesStatus = status === "all" || task.done === (status === "complete");
    const haystack = `${task.id} ${task.title} ${task.owner} ${task.group}`.toLowerCase();
    return (
      matchesStatus &&
      (workstream === undefined || task.group === workstream) &&
      haystack.includes(search)
    );
  });
  const pages = Math.max(1, Math.ceil(matches.length / 5));
  const currentPage = Math.min(page, pages - 1);
  if (currentPage !== page) setPage(currentPage);
  const failedTasks = tasks.filter((task) => changes.get(task.id) === "error");

  useLayoutEffect(() => {
    const previous = focusAfterSave.current;
    focusAfterSave.current = null;
    if (!previous || previous.checkbox.isConnected) return;
    const ownerDocument = previous.checkbox.ownerDocument;
    if (ownerDocument.activeElement !== ownerDocument.body) return;
    const checkboxes =
      taskList.current?.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    const target =
      checkboxes?.item(Math.min(previous.index, checkboxes.length - 1)) ?? searchField.current;
    target?.focus();
  }, [tasks]);

  function setChange(id: string, state?: "saving" | "error") {
    setChanges((current) => {
      const next = new Map(current);
      if (state) next.set(id, state);
      else next.delete(id);
      return next;
    });
  }

  async function setDone(task: ProjectTask, done: boolean, checkbox: HTMLInputElement) {
    if (pendingChanges.current.has(task.id)) return;
    const updated = { ...task, done };
    if (onTaskChange) {
      pendingChanges.current.add(task.id);
      setChange(task.id, "saving");
    }
    try {
      if (onTaskChange) await onTaskChange(updated);
      if (checkbox.ownerDocument.activeElement === checkbox) {
        const checkboxes = taskList.current?.querySelectorAll('input[type="checkbox"]') ?? [];
        focusAfterSave.current = { checkbox, index: Array.from(checkboxes).indexOf(checkbox) };
      }
      setTasks((current) => current.map((item) => (item.id === task.id ? updated : item)));
      if (onTaskChange) setChange(task.id);
    } catch {
      setChange(task.id, "error");
    } finally {
      pendingChanges.current.delete(task.id);
    }
  }

  function filterStatus(value: TaskStatus) {
    setStatus(value);
    setPage(0);
  }

  return (
    <Workspace
      brand="Signal Studio"
      title={projectName}
      description="Track what’s ready to ship and what each workstream still needs."
      className="lq-launch-dashboard"
      navigation={
        <nav className="lq-workspace-nav" aria-label="Project sections">
          <a href={`#${queueId}`}>Task queue</a>
          <a href={`#${progressId}`}>Workstreams</a>
        </nav>
      }
    >
      <div className="lq-dashboard-summary">
        <section className="lq-dashboard-completion" aria-label="Release readiness">
          <h2>Release readiness</h2>
          <div className="lq-dashboard-completion-value" role="status">
            <strong>{percent}%</strong>
            <span>
              {completed} of {tasks.length} tasks complete
            </span>
          </div>
          <Progress aria-label="Overall release progress" value={percent} />
        </section>
        <div className="lq-dashboard-statuses" role="group" aria-label="Quick status filters">
          {statusOptions.map(({ value, label }, index) => (
            <button
              key={value}
              type="button"
              aria-pressed={status === value}
              onClick={() => filterStatus(value)}
            >
              <strong>{[tasks.length, open, completed][index]}</strong>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="lq-workspace-split lq-dashboard-main">
        <div id={queueId}>
          <Panel
            title="Task queue"
            description={`${matches.length} ${matches.length === 1 ? "task" : "tasks"}${workstream ? ` in ${workstream}` : " in this view"}`}
          >
            <div className="lq-workspace-filters">
              <label className="lq-workspace-field lq-workspace-search">
                <span>Find tasks</span>
                <Input
                  ref={searchField}
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(0);
                  }}
                  placeholder="Search by title or owner"
                />
              </label>
              <label className="lq-workspace-field">
                <span id={`${queueId}-status`}>Status</span>
                <NativeSelect
                  aria-labelledby={`${queueId}-status`}
                  value={status}
                  onChange={(event) => filterStatus(event.target.value as TaskStatus)}
                >
                  {statusOptions.map(({ value, option }) => (
                    <NativeSelectOption key={value} value={value}>
                      {option}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </label>
              {workstream !== undefined && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setWorkstream(undefined);
                    searchField.current?.focus();
                    setPage(0);
                  }}
                >
                  Clear workstream
                </Button>
              )}
            </div>
            {matches.length > 0 ? (
              <ul ref={taskList} className="lq-workspace-list lq-dashboard-tasks">
                {matches.slice(currentPage * 5, currentPage * 5 + 5).map((task) => (
                  <li className="lq-dashboard-task" key={task.id} data-done={task.done}>
                    <Checkbox
                      aria-label={`Mark ${task.title} ${task.done ? "open" : "complete"}`}
                      checked={task.done}
                      readOnly={changes.get(task.id) === "saving"}
                      aria-busy={changes.get(task.id) === "saving"}
                      onChange={(event) =>
                        setDone(task, event.currentTarget.checked, event.currentTarget)
                      }
                    />
                    <div>
                      <strong>{task.title}</strong>
                      <small>
                        {changes.get(task.id) === "saving"
                          ? "Saving…"
                          : `${task.id} · ${task.owner}`}
                      </small>
                    </div>
                    <Badge variant="outline">{task.group}</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <Empty>No tasks match this search.</Empty>
            )}
            {pages > 1 && <Pages index={currentPage} count={pages} onChange={setPage} />}
            <p
              className={failedTasks.length ? "lq-workspace-status" : "sr-only"}
              role="status"
              data-error="true"
            >
              {failedTasks.length > 0 &&
                `Could not update ${failedTasks.map((task) => task.title).join(", ")}. Try again.`}
            </p>
          </Panel>
        </div>
        <div id={progressId}>
          <Panel title="Workstream progress" description="Select a workstream to filter the queue.">
            {[...groupCounts].map(([group, { total, complete }]) => (
              <div className="lq-dashboard-workstream" key={group}>
                <button
                  type="button"
                  aria-pressed={workstream === group}
                  onClick={() => {
                    setWorkstream(workstream === group ? undefined : group);
                    setPage(0);
                  }}
                >
                  <strong>{group}</strong>
                  <span>
                    {complete}/{total}
                  </span>
                </button>
                <Progress
                  aria-label={`${group} progress`}
                  value={Math.round((100 * complete) / total)}
                />
              </div>
            ))}
            {groupCounts.size === 0 && <Empty>No workstreams to show.</Empty>}
          </Panel>
        </div>
      </div>
    </Workspace>
  );
}
