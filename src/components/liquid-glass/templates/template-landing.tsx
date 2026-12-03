"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Bell, Check, ClipboardList, Layers3 } from "lucide-react";
import { Badge } from "../badge";
import { Button } from "../button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../dialog";
import { Input } from "../input";
import { Switch } from "../switch";
import { localSave, Panel, Workspace } from "./workspace";

export type LandingPlan = { id: string; name: string; description: string; monthly: number; yearly: number; features: readonly string[] };
export type PlanSelection = { plan: LandingPlan; billing: "monthly" | "yearly"; email: string };
export type LandingTemplateProps = { product?: string; plans?: readonly LandingPlan[]; currency?: string; onSelectPlan?: (selection: PlanSelection) => void | Promise<void> };

const demoPlans: LandingPlan[] = [
  { id: "solo", name: "Solo", description: "For a single project owner.", monthly: 0, yearly: 0, features: ["One shared workspace", "Weekly check-ins", "Public release notes"] },
  { id: "studio", name: "Studio", description: "For teams that ship together.", monthly: 24, yearly: 228, features: ["Unlimited workspaces", "Custom update schedules", "Private review links"] },
  { id: "organization", name: "Organization", description: "For multiple working teams.", monthly: 79, yearly: 756, features: ["Team permissions", "Consolidated reporting", "Priority response"] },
];

const features = [
  { Icon: Layers3, title: "A shared record", text: "See decisions, open questions, and next steps together in a project update." },
  { Icon: ClipboardList, title: "Clear handoffs", text: "Give each team member enough context they can pick up the next task." },
  { Icon: Bell, title: "Quiet reminders", text: "Nudge the right people before a review without filling their inboxes." },
];

function PlanDialog({ plan, yearly, submitPlan }: { plan: LandingPlan; yearly: boolean; submitPlan: NonNullable<LandingTemplateProps["onSelectPlan"]> }) {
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

  return <Dialog open={open} onOpenChange={next => {
    if (busy.current) return;
    if (next) { setEmail(""); setPhase("idle"); }
    setOpen(next);
  }}>
    <DialogTrigger render={<Button variant={plan.id === "studio" ? "default" : "outline"} />}>Choose {plan.name}</DialogTrigger>
    <DialogContent showCloseButton={phase !== "busy"}>
      <DialogHeader><DialogTitle>{plan.name} plan</DialogTitle>
        <DialogDescription>Leave your email to request this plan with {yearly ? "yearly" : "monthly"} billing.</DialogDescription></DialogHeader>
      <form className="lq-template-dialog-form" onSubmit={submit}>
        <label className="lq-template-dialog-field"><span>Work email</span><Input type="email" autoComplete="email" required value={email} disabled={phase === "busy" || phase === "done"} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" /></label>
        <p className="lq-template-dialog-error" role="status" style={phase === "done" ? { color: "var(--lg-foreground)" } : undefined}>{phase === "error" ? "The request failed. Please try again." : phase === "done" ? "Your plan request is ready." : ""}</p>
        <div className="lq-template-dialog-footer"><DialogClose render={<Button variant="outline" disabled={phase === "busy"} />}>{phase === "done" ? "Close" : "Cancel"}</DialogClose><Button type="submit" loading={phase === "busy"} loadingLabel="Submitting…" complete={phase === "done"} completeLabel="Request sent" disabled={phase === "busy" || phase === "done"}>Request plan</Button></div>
      </form>
    </DialogContent>
  </Dialog>;
}

export function LandingTemplate({ product = "Daymark", plans = demoPlans, currency = "USD", onSelectPlan = localSave }: LandingTemplateProps) {
  const id = useId();
  const [yearly, setYearly] = useState(false);
  const money = new Intl.NumberFormat("en", { style: "currency", currency, maximumFractionDigits: 0 });

  return <Workspace brand={product} title="Good work deserves a clear update." description="Give your team one place for project notes, release decisions, and the work that comes next." navigation={<nav className="lq-workspace-nav" aria-label="Product sections"><a href={`#${id}-features`}>Features</a><a href={`#${id}-plans`}>Pricing</a></nav>}>
    <section className="lq-workspace-feature">
      <div className="lq-workspace-copy"><h2>Start the week with everyone in sync.</h2><p>Capture the work as it happens. Share a clean project update when your team is ready.</p><a className="lq-workspace-link" href={`#${id}-plans`}>See plans</a></div>
      <div className="lq-workspace-heroart"><div className="lq-workspace-mock" aria-label="Sample weekly update"><strong>Release 24 · Weekly update</strong><div><span>Decisions shared</span><b>8</b></div><div><span>Ready for review</span><b>4</b></div><div><span>Next check-in</span><b>Thursday</b></div></div></div>
    </section>
    <section className="lq-workspace-form" id={`${id}-features`} aria-labelledby={`${id}-feature-heading`}>
      <h2 className="lq-workspace-subhead" id={`${id}-feature-heading`}>Built around the way your team works</h2>
      <div className="lq-workspace-grid">{features.map(({ Icon, title, text }) => <Panel key={title} title={title}><span className="lq-workspace-mark"><Icon size={22} aria-hidden /></span><p>{text}</p></Panel>)}</div>
    </section>
    <section className="lq-workspace-form" id={`${id}-plans`} aria-labelledby={`${id}-pricing-heading`}>
      <div className="lq-workspace-heading"><h2 className="lq-workspace-subhead" id={`${id}-pricing-heading`}>Simple pricing for projects of any size</h2><label className="lq-workspace-inline"><Switch checked={yearly} onCheckedChange={setYearly} aria-label="Yearly billing" /> Yearly billing</label></div>
      <div className="lq-workspace-grid">{plans.map(plan => <Panel key={plan.id} title={plan.name} description={plan.description} action={plan.id === "studio" && <Badge variant="outline">For teams</Badge>}>
        <p><strong className="lq-workspace-price">{money.format(yearly ? plan.yearly : plan.monthly)}</strong> <span className="lq-workspace-muted">/ {yearly ? "year" : "month"}</span></p>
        <ul className="lq-workspace-list">{plan.features.map(feature => <li className="lq-workspace-row" key={feature}><span className="lq-workspace-inline"><Check size={15} aria-hidden />{feature}</span></li>)}</ul>
        <div><PlanDialog plan={plan} yearly={yearly} submitPlan={onSelectPlan} /></div>
      </Panel>)}</div>
    </section>
  </Workspace>;
}
