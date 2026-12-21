"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Bell, CalendarDays, Check, ClipboardList, Layers3 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../accordion";
import { Badge } from "../badge";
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
import { GlassSurface } from "../glass-theme";
import { Input } from "../input";
import { Switch } from "../switch";
import { localSave, Panel, Workspace } from "./workspace";
import "./landing.css";

export type LandingPlan = {
  id: string;
  name: string;
  description: string;
  monthly: number;
  yearly: number;
  features: readonly string[];
};
export type PlanSelection = { plan: LandingPlan; billing: "monthly" | "yearly"; email: string };
export type LandingTemplateProps = {
  product?: string;
  plans?: readonly LandingPlan[];
  currency?: string;
  onSelectPlan?: (selection: PlanSelection) => void | Promise<void>;
};

const demoPlans: LandingPlan[] = [
  {
    id: "solo",
    name: "Solo",
    description: "For a single project owner.",
    monthly: 0,
    yearly: 0,
    features: ["One shared workspace", "Weekly check-ins", "Public release notes"],
  },
  {
    id: "studio",
    name: "Studio",
    description: "For teams that ship together.",
    monthly: 24,
    yearly: 228,
    features: ["Unlimited workspaces", "Custom update schedules", "Private review links"],
  },
  {
    id: "organization",
    name: "Organization",
    description: "For multiple working teams.",
    monthly: 79,
    yearly: 756,
    features: ["Team permissions", "Consolidated reporting", "Priority response"],
  },
];

const features = [
  {
    Icon: Layers3,
    title: "Capture decisions",
    text: "Keep the decision, the reason behind it, and the owner in the same place.",
  },
  {
    Icon: ClipboardList,
    title: "Hand off with context",
    text: "Send one update with the work ready for review, open questions, and next steps.",
  },
  {
    Icon: Bell,
    title: "Send timely reminders",
    text: "Give teammates a heads-up before their review is due.",
  },
];

const questions = [
  {
    id: "billing",
    question: "How does yearly billing work?",
    answer:
      "Switch to yearly billing in the plan comparison to see the full price for the year before you request a plan.",
  },
  {
    id: "compare",
    question: "Where can I compare workspace and sharing options?",
    answer:
      "Look at the included features on each plan card. Compare the workspace limits, permissions, and review options your team needs.",
  },
  {
    id: "request",
    question: "What goes into a plan request?",
    answer:
      "Your work email, selected plan, and billing period. The form shows the selected plan and billing period before you submit.",
  },
];

function WeeklyUpdate({ product }: { product: string }) {
  return (
    <figure className="lq-landing-art" aria-label="Example weekly update for the billing redesign">
      <div className="lq-landing-document">
        <div className="lq-landing-document-brand">
          {product}
          <span>Team updates</span>
        </div>
        <div className="lq-landing-document-copy">
          <p>
            Billing redesign <span aria-hidden="true">/</span> 12–16 October
          </p>
          <strong>Weekly handoff</strong>
          <ul>
            <li>
              <Check size={15} aria-hidden />
              <div>
                <b>Approved</b>
                <span>Keep invoice history available after cancellation.</span>
              </div>
            </li>
            <li>
              <ClipboardList size={15} aria-hidden />
              <div>
                <b>Ready for review</b>
                <span>Renewal reminder and plan-change copy.</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <GlassSurface className="lq-landing-reminder">
        <CalendarDays size={17} aria-hidden />
        <div>
          <strong>Next check-in</strong>
          <span>Thursday at 16:00</span>
        </div>
      </GlassSurface>
    </figure>
  );
}

function PlanDialog({
  plan,
  yearly,
  submitPlan,
}: {
  plan: LandingPlan;
  yearly: boolean;
  submitPlan: NonNullable<LandingTemplateProps["onSelectPlan"]>;
}) {
  const busy = useRef(false);
  const [email, setEmail] = useState("");
  const [phase, setPhase] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [open, setOpen] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || phase === "done") return;
    busy.current = true;
    setPhase("busy");
    try {
      await submitPlan({ plan, billing: yearly ? "yearly" : "monthly", email: email.trim() });
      setPhase("done");
    } catch {
      setPhase("error");
    } finally {
      busy.current = false;
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (busy.current) return;
        if (next) {
          setEmail("");
          setPhase("idle");
        }
        setOpen(next);
      }}
    >
      <DialogTrigger render={<Button variant={plan.id === "studio" ? "default" : "outline"} />}>
        Choose {plan.name}
      </DialogTrigger>
      <DialogContent showCloseButton={phase !== "busy"}>
        <DialogHeader className="pe-12">
          <DialogTitle>{plan.name} plan</DialogTitle>
          <DialogDescription>
            Leave your email to request this plan with {yearly ? "yearly" : "monthly"} billing.
          </DialogDescription>
        </DialogHeader>
        <form className="lq-template-dialog-form" onSubmit={submit}>
          <label className="lq-template-dialog-field">
            <span>Work email</span>
            <Input
              type="email"
              autoComplete="email"
              required
              value={email}
              readOnly={phase === "busy" || phase === "done"}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <p
            className="lq-template-dialog-error"
            role="status"
            style={phase === "done" ? { color: "var(--lg-foreground)" } : undefined}
          >
            {phase === "error"
              ? "Request failed. Try again."
              : phase === "done"
                ? "Your plan request is ready."
                : ""}
          </p>
          <div className="lq-template-dialog-footer">
            <DialogClose render={<Button variant="outline" disabled={phase === "busy"} />}>
              {phase === "done" ? "Close" : "Cancel"}
            </DialogClose>
            <Button
              type="submit"
              loading={phase === "busy"}
              loadingLabel="Submitting…"
              complete={phase === "done"}
              completeLabel="Request sent"
              aria-disabled={phase === "done"}
            >
              Request plan
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function LandingTemplate({
  product = "Daymark",
  plans = demoPlans,
  currency = "USD",
  onSelectPlan = localSave,
}: LandingTemplateProps) {
  const id = useId();
  const [yearly, setYearly] = useState(false);
  const money = new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  });

  return (
    <Workspace
      brand={product}
      className="lq-landing-page"
      navigation={
        <nav className="lq-workspace-nav" aria-label="Product sections">
          <a href={`#${id}-features`}>Features</a>
          <a href={`#${id}-plans`}>Pricing</a>
        </nav>
      }
      intro={
        <header className="lq-landing-hero">
          <div className="lq-landing-headline">
            <h1>Good work deserves a clear update.</h1>
            <p>
              Share decisions, work ready for review, and the next handoff in one weekly update.
            </p>
            <div className="lq-landing-actions">
              <a className="lq-landing-cta" href={`#${id}-plans`}>
                See plans
              </a>
              <a className="lq-workspace-link" href={`#${id}-features`}>
                How it works
              </a>
            </div>
          </div>
          <WeeklyUpdate product={product} />
        </header>
      }
    >
      <section
        className="lq-landing-section"
        id={`${id}-features`}
        aria-labelledby={`${id}-feature-heading`}
      >
        <div className="lq-landing-section-heading">
          <h2 id={`${id}-feature-heading`}>From decision to handoff</h2>
          <p>Build the update as work happens, then share it in one place.</p>
        </div>
        <div className="lq-landing-feature-grid">
          {features.map(({ Icon, title, text }) => (
            <article key={title}>
              <span className="lq-workspace-mark">
                <Icon size={20} aria-hidden />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section
        className="lq-landing-section"
        id={`${id}-plans`}
        aria-labelledby={`${id}-pricing-heading`}
      >
        <div className="lq-workspace-heading lq-landing-section-heading">
          <div>
            <h2 id={`${id}-pricing-heading`}>Choose a plan</h2>
            <p>Compare annual and monthly costs before requesting access.</p>
          </div>
          <label className="lq-landing-billing">
            <Switch checked={yearly} onCheckedChange={setYearly} aria-label="Yearly billing" />{" "}
            Yearly billing
          </label>
        </div>
        <div className="lq-workspace-grid lq-landing-plans">
          {plans.map((plan) => (
            <Panel
              key={plan.id}
              className={plan.id === "studio" ? "lq-landing-plan-featured" : undefined}
              title={plan.name}
              description={plan.description}
              action={plan.id === "studio" && <Badge variant="outline">For teams</Badge>}
            >
              <p>
                <strong className="lq-workspace-price">
                  {money.format(yearly ? plan.yearly : plan.monthly)}
                </strong>{" "}
                <span className="lq-workspace-muted">/ {yearly ? "year" : "month"}</span>
              </p>
              <ul className="lq-workspace-list">
                {plan.features.map((feature) => (
                  <li className="lq-workspace-row" key={feature}>
                    <span className="lq-workspace-inline">
                      <Check size={15} aria-hidden />
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <div>
                <PlanDialog plan={plan} yearly={yearly} submitPlan={onSelectPlan} />
              </div>
            </Panel>
          ))}
        </div>
      </section>
      <section className="lq-landing-section lq-landing-faq" aria-labelledby={`${id}-questions`}>
        <div className="lq-landing-section-heading">
          <h2 id={`${id}-questions`}>Questions before you start</h2>
        </div>
        <Accordion>
          {questions.map(({ id, question, answer }) => (
            <AccordionItem key={id} value={id}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </Workspace>
  );
}
