"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "../button";
import { Empty, Panel, Workspace } from "./workspace";

export type LinkDestination = { id: string; label: string; description: string; group: string; href: string; external?: boolean };
export type HubProfile = { name: string; initials: string; bio: string; email: string };
export type LinkHubTemplateProps = { profile?: HubProfile; destinations?: readonly LinkDestination[]; onVisit?: (destination: LinkDestination) => void };

const demoProfile: HubProfile = { name: "Cass Vale", initials: "CV", bio: "Independent designer and educator. Find my work, classes, and ways to get in touch.", email: "hello@example.com" };
const demoLinks: LinkDestination[] = [
  { id: "journal", label: "Field Notes newsletter", description: "Writing about design and the people who do it.", group: "Writing", href: "https://buttondown.com/", external: true },
  { id: "library", label: "Design systems reading list", description: "Reference materials for considerate design systems.", group: "Writing", href: "https://designsystem.digital.gov/", external: true },
  { id: "projects", label: "Open-source projects", description: "Browse public work and component experiments.", group: "Work", href: "https://github.com/andongmin94", external: true },
  { id: "archive", label: "Interface archive", description: "A collection of product design artifacts.", group: "Work", href: "https://www.designmuseum.org/", external: true },
  { id: "contact", label: "Send an email", description: "Questions about workshops or working together.", group: "Contact", href: "mailto:hello@example.com" },
];

export function LinkHubTemplate({ profile = demoProfile, destinations = demoLinks, onVisit }: LinkHubTemplateProps) {
  const [group, setGroup] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const groups = [...new Set(destinations.map(destination => destination.group))];
  const shownGroups = group === null ? groups : groups.filter(item => item === group);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  return <Workspace brand="Link studio" title={profile.name} description={profile.bio} className="lq-workspace-hub">
    <div className="lq-workspace-inline" style={{ justifyContent: "center" }}><span className="lq-workspace-avatar" aria-hidden>{profile.initials}</span></div>
    <div className="lq-workspace-pillbar" role="group" aria-label="Destination groups" style={{ justifyContent: "center" }}><Button size="sm" variant={group === null ? "default" : "ghost"} aria-pressed={group === null} onClick={() => setGroup(null)}>All links</Button>{groups.map(item => <Button variant={group === item ? "default" : "ghost"} aria-pressed={group === item} size="sm" key={item} onClick={() => setGroup(item)}>{item}</Button>)}</div>
    {shownGroups.length ? shownGroups.map(item => <Panel title={item} key={item}>
      <ul className="lq-workspace-list">{destinations.filter(destination => destination.group === item).map(destination => <li key={destination.id}>
        <a className="lq-workspace-row lq-workspace-destination" href={destination.href} target={destination.external ? "_blank" : undefined} rel={destination.external ? "noopener noreferrer" : undefined} onClick={() => onVisit?.(destination)}>
          <span><strong>{destination.label}</strong><small>{destination.description}{destination.external && " · Opens in a new tab"}</small></span>{destination.external && <ExternalLink size={17} aria-hidden />}
        </a>
      </li>)}</ul>
    </Panel>) : <Empty>No links in this group.</Empty>}
    <Panel title="Contact"><div className="lq-workspace-inline"><a className="lq-workspace-link" href={`mailto:${profile.email}`}>{profile.email}</a><Button size="sm" variant="outline" complete={copyState === "copied"} completeLabel="Email copied" onClick={copyEmail}>Copy email</Button></div><p className="lq-workspace-status" role="status" data-error={copyState === "error"}>{copyState === "copied" ? "Email copied to your clipboard." : copyState === "error" ? "Clipboard unavailable. Select the address to copy it." : ""}</p></Panel>
  </Workspace>;
}
