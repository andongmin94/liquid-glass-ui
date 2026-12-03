"use client";

import { useId, useState } from "react";
import { Badge } from "../badge";
import { Checkbox } from "../checkbox";
import { Input } from "../input";
import { Progress } from "../progress";
import { NativeSelect, NativeSelectOption } from "../select";
import { Empty, Metrics, Pages, Panel, Workspace } from "./workspace";

export type ProjectTask = { id: string; title: string; owner: string; group: string; done: boolean };
export type DashboardTemplateProps = {
  projectName?: string;
  initialTasks?: readonly ProjectTask[];
  onTaskChange?: (task: ProjectTask) => void;
};

const demoTasks: ProjectTask[] = [
  { id: "LD-104", title: "Map the checkout journey", owner: "Inez", group: "Research", done: true },
  { id: "LD-108", title: "Prototype the renewal reminder", owner: "Owen", group: "Design", done: false },
  { id: "LD-111", title: "Review empty and error states with support", owner: "Inez", group: "Design", done: false },
  { id: "LD-112", title: "Publish button tokens to the registry", owner: "Nao", group: "Delivery", done: true },
  { id: "LD-116", title: "Test keyboard navigation on the billing page", owner: "Owen", group: "Delivery", done: false },
  { id: "LD-117", title: "Interview new workspace administrators", owner: "Inez", group: "Research", done: true },
  { id: "LD-120", title: "Confirm the release notes with translators", owner: "Nao", group: "Delivery", done: false },
];

export function DashboardTemplate({ projectName = "Launch dashboard", initialTasks = demoTasks, onTaskChange }: DashboardTemplateProps) {
  const queueId = useId();
  const progressId = useId();
  const [tasks, setTasks] = useState([...initialTasks]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(0);
  const completed = tasks.filter(task => task.done).length;
  const groups = [...new Set(tasks.map(task => task.group))];
  const matches = tasks.filter(task => {
    const matchesStatus = status === "all" || task.done === (status === "complete");
    const haystack = `${task.id} ${task.title} ${task.owner} ${task.group}`.toLowerCase();
    return matchesStatus && haystack.includes(query.trim().toLowerCase());
  });
  const pages = Math.max(1, Math.ceil(matches.length / 5));
  const currentPage = Math.min(page, pages - 1);

  function setDone(task: ProjectTask, done: boolean) {
    const updated = { ...task, done };
    setTasks(current => current.map(item => item.id === task.id ? updated : item));
    onTaskChange?.(updated);
  }

  return <Workspace brand="Signal Studio" title={projectName} description="Review the release plan and check off finished work." navigation={<nav className="lq-workspace-nav" aria-label="Project sections"><a href={`#${queueId}`}>Task queue</a><a href={`#${progressId}`}>Progress</a></nav>}>
    <Metrics items={[
      { label: "Total tasks", value: tasks.length, detail: "Across all workstreams" },
      { label: "Completed", value: completed, detail: "Ready for the release" },
      { label: "Still open", value: tasks.length - completed, detail: "In the current plan" },
    ]} />
    <div className="lq-workspace-split">
      <div id={queueId}>
        <Panel title="Task queue" description="Filter the list or mark tasks complete directly.">
          <div className="lq-workspace-filters">
            <label className="lq-workspace-field lq-workspace-search"><span>Find tasks</span><Input type="search" value={query} onChange={event => { setQuery(event.target.value); setPage(0); }} placeholder="Search by title or owner" /></label>
            <label className="lq-workspace-field"><span>Status</span><NativeSelect value={status} onChange={event => { setStatus(event.target.value); setPage(0); }}><NativeSelectOption value="all">All statuses</NativeSelectOption><NativeSelectOption value="open">Open</NativeSelectOption><NativeSelectOption value="complete">Complete</NativeSelectOption></NativeSelect></label>
          </div>
          {matches.length > 0 ? <ul className="lq-workspace-list">{matches.slice(currentPage * 5, currentPage * 5 + 5).map(task => <li className="lq-workspace-row" key={task.id}>
            <div className="lq-workspace-inline"><Checkbox aria-label={`Mark ${task.title} ${task.done ? "open" : "complete"}`} checked={task.done} onCheckedChange={checked => setDone(task, checked === true)} /><div><strong>{task.title}</strong><small>{task.id} · {task.owner}</small></div></div><Badge variant="outline">{task.group}</Badge>
          </li>)}</ul> : <Empty>No tasks match this search.</Empty>}
          {pages > 1 && <Pages index={currentPage} count={pages} onChange={setPage} />}
        </Panel>
      </div>
      <div id={progressId}>
        <Panel title="Workstream progress" description="Completed tasks as a share of planned tasks.">
          {groups.map(group => {
            const total = tasks.filter(task => task.group === group).length;
            const checked = tasks.filter(task => task.done && task.group === group).length;
            return <div key={group}><div className="lq-workspace-row"><strong>{group}</strong><small>{checked}/{total}</small></div><Progress aria-label={`${group} progress`} value={Math.round(100 * checked / total)} /></div>;
          })}
          {groups.length === 0 && <Empty>No workstreams to show.</Empty>}
        </Panel>
      </div>
    </div>
  </Workspace>;
}
