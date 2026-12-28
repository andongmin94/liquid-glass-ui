"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Button } from "../button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog";
import { Input } from "../input";
import { Textarea } from "../textarea";
import { Empty, localSave, Workspace } from "./workspace";
import "./portfolio.css";

export type PortfolioProject = {
  id: string;
  name: string;
  field: string;
  year: string;
  summary: string;
  story: string;
  outcomes: readonly string[];
  tone: "violet" | "teal" | "rose";
};
export type PortfolioInquiry = { name: string; email: string; brief: string };
export type PortfolioTemplateProps = {
  studioName?: string;
  projects?: readonly PortfolioProject[];
  onInquiry?: (inquiry: PortfolioInquiry) => void | Promise<void>;
};

const demoProjects: PortfolioProject[] = [
  {
    id: "interlude",
    name: "Interlude",
    field: "Product design",
    year: "2026",
    summary:
      "A booking tool for musicians coordinating a room, equipment, and a time that works for everyone.",
    story:
      "We followed musicians through planning sessions and found that room availability and equipment were the first decisions, even though the existing flow put those details near the end. We prototyped a single availability view and tested the keyboard path through room and equipment selection.",
    outcomes: [
      "Reduced the booking flow from six steps to three",
      "Added keyboard access to the equipment picker",
    ],
    tone: "violet",
  },
  {
    id: "lattice",
    name: "Lattice",
    field: "Design systems",
    year: "2025",
    summary: "Shared interface patterns for a field research team collecting observations offline.",
    story:
      "We designed shared controls for data entry and review, then tested the system with researchers on small devices outdoors. The data-entry examples explicitly distinguish observations that haven’t synced from values a researcher actually left blank.",
    outcomes: [
      "Released 32 documented component patterns",
      "Created examples for offline and uncertain data",
    ],
    tone: "teal",
  },
  {
    id: "rosen",
    name: "Rosen Journal",
    field: "Editorial",
    year: "2025",
    summary: "An archive for long-form conversations with working artists and designers.",
    story:
      "We studied how readers returned to interviews and gave each conversation a topic, searchable guest name, and a linked section outline. The reading view was tested at narrow widths and zoom, with the date and guest information kept close to the title.",
    outcomes: [
      "Launched a topic-led search and archive",
      "Made articles readable at 320 pixels and 200% zoom",
    ],
    tone: "rose",
  },
];

const services = [
  {
    name: "Digital products",
    description:
      "Research, interface design, and prototypes for a product or a workflow that needs a clearer path.",
  },
  {
    name: "Design systems",
    description:
      "Component foundations, accessible patterns, and documentation teams can use in everyday work.",
  },
  {
    name: "Editorial experience",
    description: "Content structure, reading, and navigation for archives and publications.",
  },
];

const emptyInquiry: PortfolioInquiry = { name: "", email: "", brief: "" };

function Inquiry({
  submitInquiry,
}: {
  submitInquiry: NonNullable<PortfolioTemplateProps["onInquiry"]>;
}) {
  const saving = useRef(false);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<PortfolioInquiry>(emptyInquiry);
  const [state, setState] = useState<"idle" | "saving" | "sent" | "error">("idle");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving.current || state === "sent" || !draft.name.trim() || !draft.brief.trim()) return;
    saving.current = true;
    setState("saving");
    try {
      await submitInquiry({
        name: draft.name.trim(),
        email: draft.email.trim(),
        brief: draft.brief.trim(),
      });
      setState("sent");
    } catch {
      setState("error");
    } finally {
      saving.current = false;
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (saving.current) return;
        if (next) {
          if (state === "sent") setDraft(emptyInquiry);
          setState("idle");
        }
        setOpen(next);
      }}
    >
      <DialogTrigger render={<Button />}>Start a project</DialogTrigger>
      <DialogContent showCloseButton={state !== "saving"}>
        <DialogHeader className="pe-12">
          <DialogTitle>Tell us about your project</DialogTitle>
          <DialogDescription>Share the context and where you’d like some help.</DialogDescription>
        </DialogHeader>
        <form className="lq-template-dialog-form" onSubmit={send}>
          <label className="lq-template-dialog-field">
            <span>Name</span>
            <Input
              autoComplete="name"
              pattern=".*\S.*"
              required
              readOnly={state === "saving" || state === "sent"}
              value={draft.name}
              onChange={(event) => setDraft({ ...draft, name: event.target.value })}
            />
          </label>
          <label className="lq-template-dialog-field">
            <span>Email</span>
            <Input
              autoComplete="email"
              type="email"
              required
              readOnly={state === "saving" || state === "sent"}
              value={draft.email}
              onChange={(event) => setDraft({ ...draft, email: event.target.value })}
            />
          </label>
          <label className="lq-template-dialog-field">
            <span>Project brief</span>
            <Textarea
              required
              rows={4}
              readOnly={state === "saving" || state === "sent"}
              value={draft.brief}
              onChange={(event) => {
                const brief = event.currentTarget.value;
                event.currentTarget.setCustomValidity(
                  brief && !brief.trim() ? "Describe your project before sending." : "",
                );
                setDraft({ ...draft, brief });
              }}
            />
          </label>
          <p
            role="status"
            className="lq-template-dialog-error"
            style={state === "sent" ? { color: "var(--lg-foreground)" } : undefined}
          >
            {state === "sent"
              ? "Inquiry received."
              : state === "error"
                ? "Send failed. Try again."
                : ""}
          </p>
          <div className="lq-template-dialog-footer">
            <DialogClose
              onClick={() => setDraft(emptyInquiry)}
              render={<Button variant="outline" disabled={state === "saving"} />}
            >
              {state === "sent" ? "Close" : "Cancel"}
            </DialogClose>
            <Button
              type="submit"
              loading={state === "saving"}
              loadingLabel="Sending…"
              complete={state === "sent"}
              completeLabel="Inquiry sent"
              aria-disabled={state === "sent"}
            >
              Send inquiry
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function PortfolioTemplate({
  studioName = "Elsewhere Studio",
  projects = demoProjects,
  onInquiry = localSave,
}: PortfolioTemplateProps) {
  const id = useId();
  const [active, setActive] = useState<string | null>(null);

  return (
    <Workspace
      brand={studioName}
      title="Design for the work people really do."
      description="An independent practice building digital tools, design systems, and reading experiences."
      className="lq-portfolio-page"
      actions={<Inquiry submitInquiry={onInquiry} />}
      navigation={
        <nav className="lq-workspace-nav" aria-label="Studio sections">
          <a href={`#${id}-work`}>Selected work</a>
          <a href={`#${id}-services`}>Services</a>
        </nav>
      }
    >
      <section
        className="lq-portfolio-section"
        id={`${id}-work`}
        aria-labelledby={`${id}-work-heading`}
      >
        <h2 id={`${id}-work-heading`}>Selected work</h2>
        {!projects.length && <Empty>Case studies will appear here.</Empty>}
        <div className="lq-portfolio-projects">
          {projects.map((project, index) => {
            const panelId = `${id}-case-${index}`;
            const expanded = active === project.id;
            return (
              <article className="lq-portfolio-project" key={project.id}>
                <div className="lq-portfolio-cover" data-tone={project.tone} aria-hidden="true">
                  <div className="lq-portfolio-cover-object">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
                <div className="lq-portfolio-project-copy">
                  <p className="lq-portfolio-project-meta">
                    <span>{project.field}</span>
                    <span>{project.year}</span>
                  </p>
                  <h3>{project.name}</h3>
                  <p className="lq-portfolio-summary">{project.summary}</p>
                  {project.outcomes[0] && (
                    <p className="lq-portfolio-outcome">{project.outcomes[0]}</p>
                  )}
                  <div>
                    <Button
                      size="sm"
                      variant="outline"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => setActive(expanded ? null : project.id)}
                    >
                      {expanded ? "Close case study" : "Read case study"}
                    </Button>
                  </div>
                </div>
                <div id={panelId} className="lq-portfolio-detail" hidden={!expanded}>
                  <section>
                    <h4>Approach</h4>
                    <p>{project.story}</p>
                  </section>
                  {!!project.outcomes.length && (
                    <section>
                      <h4>Outcomes</h4>
                      <ul>
                        {project.outcomes.map((outcome) => (
                          <li key={outcome}>{outcome}</li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section
        className="lq-portfolio-section"
        id={`${id}-services`}
        aria-labelledby={`${id}-services-heading`}
      >
        <h2 id={`${id}-services-heading`}>Services</h2>
        <dl className="lq-portfolio-services">
          {services.map(({ name, description }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </section>
    </Workspace>
  );
}
