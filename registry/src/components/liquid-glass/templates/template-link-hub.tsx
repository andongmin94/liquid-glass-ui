"use client";

import { useId, useState } from "react";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Button } from "../button";
import { Empty, Workspace } from "./workspace";
import "./editorial.css";

export type LinkDestination = {
  id: string;
  label: string;
  description: string;
  group: string;
  href: string;
  external?: boolean;
};
export type HubProfile = { name: string; initials: string; bio: string; email: string };
export type LinkHubTemplateProps = {
  profile?: HubProfile;
  destinations?: readonly LinkDestination[];
  onVisit?: (destination: LinkDestination) => void;
};

const demoProfile: HubProfile = {
  name: "Cass Vale",
  initials: "CV",
  bio: "Independent designer and educator. I collect practical resources for people making digital things together.",
  email: "hello@example.com",
};
const demoLinks = (email: string): LinkDestination[] => [
  {
    id: "journal",
    label: "Buttondown",
    description: "A small publishing tool for sending an independent newsletter.",
    group: "Writing",
    href: "https://buttondown.com/",
    external: true,
  },
  {
    id: "library",
    label: "U.S. Web Design System",
    description: "Public guidance for writing and designing accessible government services.",
    group: "Writing",
    href: "https://designsystem.digital.gov/",
    external: true,
  },
  {
    id: "projects",
    label: "Open-source projects",
    description: "A collection of public UI registries and component experiments on GitHub.",
    group: "Work",
    href: "https://github.com/andongmin94",
    external: true,
  },
  {
    id: "archive",
    label: "Design Museum",
    description: "Exhibitions that place everyday objects in their design context.",
    group: "Work",
    href: "https://www.designmuseum.org/",
    external: true,
  },
  {
    id: "contact",
    label: "Send a note",
    description: "Propose a workshop or ask about collaborating on a project.",
    group: "Contact",
    href: `mailto:${email}`,
  },
];

function CopyEmail({ email }: { email: string }) {
  const [copyState, setCopyState] = useState<"idle" | "copying" | "copied" | "error">("idle");

  async function copyEmail() {
    setCopyState("copying");
    try {
      await navigator.clipboard.writeText(email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <>
      <Button
        size="sm"
        variant="outline"
        loading={copyState === "copying"}
        complete={copyState === "copied"}
        completeLabel="Email copied"
        onClick={copyEmail}
      >
        Copy email
      </Button>
      <p role="status" data-error={copyState === "error"}>
        {copyState === "copied"
          ? "Email copied to your clipboard."
          : copyState === "error"
            ? "Clipboard unavailable. Select the address to copy it."
            : ""}
      </p>
    </>
  );
}

export function LinkHubTemplate({
  profile = demoProfile,
  destinations = demoLinks(profile.email),
  onVisit,
}: LinkHubTemplateProps) {
  const linksId = useId();
  const contactId = useId();
  const [group, setGroup] = useState<string | null>(null);
  const groups = [...new Set(destinations.map((destination) => destination.group))];
  if (group !== null && !groups.includes(group)) setGroup(null);
  const shownGroups = group === null ? groups : [group];

  return (
    <Workspace
      brand="Link studio"
      className="lq-link-hub"
      navigation={
        <nav className="lq-workspace-nav" aria-label="Profile sections">
          <a href={`#${linksId}`}>Links</a>
          <a href={`#${contactId}`}>Contact</a>
        </nav>
      }
      intro={
        <header className="lq-link-profile">
          <span className="lq-link-monogram" aria-hidden>
            {profile.initials}
          </span>
          <div>
            <h1>{profile.name}</h1>
            <p>{profile.bio}</p>
          </div>
        </header>
      }
    >
      <section className="lq-link-directory" id={linksId} aria-labelledby={`${linksId}-heading`}>
        <header className="lq-link-directory-heading">
          <h2 id={`${linksId}-heading`}>Links</h2>
          <div className="lq-workspace-pillbar" role="group" aria-label="Destination groups">
            <Button
              size="sm"
              variant={group === null ? "soft" : "ghost"}
              aria-pressed={group === null}
              onClick={() => setGroup(null)}
            >
              All links
            </Button>
            {groups.map((item) => (
              <Button
                variant={group === item ? "soft" : "ghost"}
                aria-pressed={group === item}
                size="sm"
                key={item}
                onClick={() => setGroup(item)}
              >
                {item}
              </Button>
            ))}
          </div>
        </header>
        {shownGroups.length ? (
          shownGroups.map((item) => (
            <section className="lq-link-directory-group" key={item}>
              <h3>{item}</h3>
              <ul>
                {destinations
                  .filter((destination) => destination.group === item)
                  .map((destination) => (
                    <li key={destination.id}>
                      <a
                        className="lq-link-destination"
                        href={destination.href}
                        target={destination.external ? "_blank" : undefined}
                        rel={destination.external ? "noopener noreferrer" : undefined}
                        onClick={() => onVisit?.(destination)}
                      >
                        <span>
                          <strong>{destination.label}</strong>
                          <small>{destination.description}</small>
                          {destination.external && (
                            <span className="sr-only"> (Opens in a new tab)</span>
                          )}
                        </span>
                        {destination.external ? (
                          <ArrowUpRight size={19} aria-hidden />
                        ) : (
                          <ArrowRight size={19} aria-hidden />
                        )}
                      </a>
                    </li>
                  ))}
              </ul>
            </section>
          ))
        ) : (
          <Empty>No links in this group.</Empty>
        )}
      </section>
      <section id={contactId} className="lq-link-contact" aria-labelledby={`${contactId}-heading`}>
        <div className="lq-link-contact-address">
          <Mail size={21} aria-hidden />
          <div>
            <h2 id={`${contactId}-heading`}>Get in touch</h2>
            <a className="lq-workspace-link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
        </div>
        <CopyEmail key={profile.email} email={profile.email} />
      </section>
    </Workspace>
  );
}
