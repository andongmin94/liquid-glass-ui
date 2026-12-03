"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Badge } from "../badge";
import { Button } from "../button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../dialog";
import { Input } from "../input";
import { Textarea } from "../textarea";
import { localSave, Panel, Workspace } from "./workspace";

export type PortfolioProject = { id: string; name: string; field: string; year: string; summary: string; story: string; outcomes: readonly string[]; tone: "violet" | "teal" | "rose" };
export type PortfolioInquiry = { name: string; email: string; brief: string };
export type PortfolioTemplateProps = { studioName?: string; projects?: readonly PortfolioProject[]; onInquiry?: (inquiry: PortfolioInquiry) => void | Promise<void> };

const demoProjects: PortfolioProject[] = [
  { id: "interlude", name: "Interlude", field: "Product design", year: "2026", summary: "A calmer way to find an open rehearsal space.", story: "We followed musicians through planning sessions and reworked the booking flow around the two things people needed first: availability and room equipment.", outcomes: ["Reduced the booking flow from six steps to three", "Added keyboard access to the equipment picker"], tone: "violet" },
  { id: "lattice", name: "Lattice", field: "Design systems", year: "2025", summary: "A design system for an expanding field research team.", story: "We designed shared controls for data entry and review, then tested the system with researchers on small devices and in low-contrast outdoor settings.", outcomes: ["Released 32 documented component patterns", "Created examples for offline and uncertain data"], tone: "teal" },
  { id: "rosen", name: "Rosen Journal", field: "Editorial", year: "2025", summary: "A reading experience for long-form studio interviews.", story: "The archive lets people find conversations by craft, location, or guest. We set the typography and navigation around reading on the move.", outcomes: ["Launched a topic-led search and archive", "Made articles readable at 320 pixels and 200% zoom"], tone: "rose" },
];

function Inquiry({ submitInquiry }: { submitInquiry: NonNullable<PortfolioTemplateProps["onInquiry"]> }) {
  const saving = useRef(false);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<PortfolioInquiry>({ name: "", email: "", brief: "" });
  const [state, setState] = useState<"idle" | "saving" | "sent" | "error">("idle");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving.current || state === "sent" || !draft.name.trim() || !draft.brief.trim()) return;
    saving.current = true;
    setState("saving");
    try {
      await submitInquiry({ name: draft.name.trim(), email: draft.email.trim(), brief: draft.brief.trim() });
      setState("sent");
    } catch {
      setState("error");
    } finally {
      saving.current = false;
    }
  }

  return <Dialog open={open} onOpenChange={next => {
    if (saving.current) return;
    if (next) { setDraft({ name: "", email: "", brief: "" }); setState("idle"); }
    setOpen(next);
  }}>
    <DialogTrigger render={<Button />}>Start a project</DialogTrigger>
    <DialogContent showCloseButton={state !== "saving"}>
      <DialogHeader><DialogTitle>Tell us about your project</DialogTitle><DialogDescription>Share the context and where you’d like some help.</DialogDescription></DialogHeader>
      <form className="lq-template-dialog-form" onSubmit={send}>
        <label className="lq-template-dialog-field"><span>Name</span><Input autoComplete="name" pattern=".*\S.*" required disabled={state === "saving" || state === "sent"} value={draft.name} onChange={event => setDraft({ ...draft, name: event.target.value })} /></label>
        <label className="lq-template-dialog-field"><span>Email</span><Input autoComplete="email" type="email" required disabled={state === "saving" || state === "sent"} value={draft.email} onChange={event => setDraft({ ...draft, email: event.target.value })} /></label>
        <label className="lq-template-dialog-field"><span>Project brief</span><Textarea required rows={4} disabled={state === "saving" || state === "sent"} value={draft.brief} onChange={event => setDraft({ ...draft, brief: event.target.value })} /></label>
        <p role="status" className="lq-template-dialog-error" style={state === "sent" ? { color: "var(--lg-foreground)" } : undefined}>{state === "sent" ? "Inquiry received." : state === "error" ? "The inquiry could not be sent. Please try again." : ""}</p>
        <div className="lq-template-dialog-footer"><DialogClose render={<Button variant="outline" disabled={state === "saving"} />}>{state === "sent" ? "Close" : "Cancel"}</DialogClose><Button type="submit" loading={state === "saving"} loadingLabel="Sending…" complete={state === "sent"} completeLabel="Inquiry sent" disabled={state === "saving" || state === "sent"}>Send inquiry</Button></div>
      </form>
    </DialogContent>
  </Dialog>;
}

export function PortfolioTemplate({ studioName = "Elsewhere Studio", projects = demoProjects, onInquiry = localSave }: PortfolioTemplateProps) {
  const id = useId();
  const [active, setActive] = useState<string | null>(null);

  return <Workspace brand={studioName} title="Design for the work people really do." description="An independent practice for digital products, editorial experiences, and design systems." actions={<Inquiry submitInquiry={onInquiry} />} navigation={<nav className="lq-workspace-nav" aria-label="Studio sections"><a href={`#${id}-work`}>Selected work</a><a href={`#${id}-services`}>Services</a></nav>}>
    <section className="lq-workspace-form" id={`${id}-work`} aria-labelledby={`${id}-work-heading`}>
      <h2 className="lq-workspace-subhead" id={`${id}-work-heading`}>Selected work</h2>
      <div className="lq-workspace-grid">{projects.map((project, index) => {
        const panelId = `${id}-case-${index}`;
        const expanded = active === project.id;
        return <Panel key={project.id}>
          <div className="lq-workspace-case" data-tone={project.tone}><strong>{project.name}</strong></div>
          <div className="lq-workspace-inline"><Badge variant="outline">{project.field}</Badge><span className="lq-workspace-muted">{project.year}</span></div>
          <p>{project.summary}</p>
          <div><Button size="sm" variant="outline" aria-expanded={expanded} aria-controls={panelId} onClick={() => setActive(expanded ? null : project.id)}>{expanded ? "Close case study" : "Read case study"}</Button></div>
          <div id={panelId} hidden={!expanded}>
            <div className="lq-workspace-copy"><p>{project.story}</p><h3 className="lq-workspace-subhead">Outcomes</h3><ul>{project.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul></div>
          </div>
        </Panel>;
      })}</div>
    </section>
    <section id={`${id}-services`}><Panel title="Services" description="We work on focused projects with product and content teams."><ul className="lq-workspace-list"><li className="lq-workspace-row"><div><strong>Product and interface design</strong><small>Research, prototyping, accessibility, and testing.</small></div></li><li className="lq-workspace-row"><div><strong>Design systems</strong><small>Reusable foundations, components, and adoption support.</small></div></li><li className="lq-workspace-row"><div><strong>Editorial experience</strong><small>Content structure, reading, and navigation.</small></div></li></ul></Panel></section>
  </Workspace>;
}
