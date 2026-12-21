"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Button } from "../button";
import { Input } from "../input";
import { Switch } from "../switch";
import { Textarea } from "../textarea";
import { localSave, Panel, Workspace } from "./workspace";

export type ProfileSettings = {
  name: string;
  email: string;
  bio: string;
  projectUpdates: boolean;
  weeklyDigest: boolean;
};
export type SettingsTemplateProps = {
  initialValues?: ProfileSettings;
  onSave?: (settings: ProfileSettings) => void | Promise<void>;
};

const demoProfile: ProfileSettings = {
  name: "Jordan Kim",
  email: "jordan@example.com",
  bio: "Design lead for the platform team. Working on clearer release communication and better onboarding.",
  projectUpdates: true,
  weeklyDigest: false,
};

export function SettingsTemplate({
  initialValues = demoProfile,
  onSave = localSave,
}: SettingsTemplateProps) {
  const id = useId();
  const saving = useRef(false);
  const nameField = useRef<HTMLInputElement>(null);
  const [saved, setSaved] = useState(initialValues);
  const [draft, setDraft] = useState(initialValues);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const dirty =
    draft.name !== saved.name ||
    draft.email !== saved.email ||
    draft.bio !== saved.bio ||
    draft.projectUpdates !== saved.projectUpdates ||
    draft.weeklyDigest !== saved.weeklyDigest;
  const initials =
    draft.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => [...part][0])
      .join("")
      .toUpperCase() || "?";

  function update<K extends keyof ProfileSettings>(key: K, value: ProfileSettings[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    setState("idle");
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving.current || !dirty || !draft.name.trim()) return;
    saving.current = true;
    setState("saving");
    const submitted = {
      ...draft,
      name: draft.name.trim(),
      email: draft.email.trim(),
      bio: draft.bio.trim(),
    };
    try {
      await onSave(submitted);
      setSaved(submitted);
      setDraft(submitted);
      setState("saved");
    } catch {
      setState("error");
    } finally {
      saving.current = false;
    }
  }

  const status = {
    idle: dirty ? "Unsaved changes" : "All changes saved",
    saving: "Saving your profile…",
    saved: "Profile saved.",
    error: "Save failed. Your edits are available to retry.",
  }[state];

  return (
    <Workspace
      brand="Signal Studio"
      title="Account settings"
      description="Manage how your profile appears and which updates you receive."
      navigation={
        <nav className="lq-workspace-nav" aria-label="Settings sections">
          <a href={`#${id}-profile`}>Profile</a>
          <a href={`#${id}-notifications`}>Notifications</a>
        </nav>
      }
    >
      <div className="lq-workspace-split">
        <form className="lq-workspace-form" onSubmit={save}>
          <div id={`${id}-profile`}>
            <Panel
              title="Public profile"
              description="This information appears in your workspace directory."
            >
              <label className="lq-workspace-field">
                <span>Display name</span>
                <Input
                  ref={nameField}
                  required
                  maxLength={100}
                  pattern=".*\S.*"
                  autoComplete="name"
                  value={draft.name}
                  readOnly={state === "saving"}
                  onChange={(event) => update("name", event.target.value)}
                />
              </label>
              <label className="lq-workspace-field">
                <span>Email address</span>
                <Input
                  required
                  type="email"
                  autoComplete="email"
                  value={draft.email}
                  readOnly={state === "saving"}
                  onChange={(event) => update("email", event.target.value)}
                />
              </label>
              <label className="lq-workspace-field">
                <span>Bio</span>
                <Textarea
                  maxLength={240}
                  rows={4}
                  value={draft.bio}
                  readOnly={state === "saving"}
                  onChange={(event) => update("bio", event.target.value)}
                />
                <small className="lq-workspace-muted">{draft.bio.length}/240 characters</small>
              </label>
            </Panel>
          </div>
          <div id={`${id}-notifications`}>
            <Panel title="Notifications">
              <div className="lq-workspace-row">
                <div>
                  <strong id={`${id}-updates`}>Project updates</strong>
                  <small>Mentions, assignments and release changes.</small>
                </div>
                <Switch
                  aria-labelledby={`${id}-updates`}
                  checked={draft.projectUpdates}
                  disabled={state === "saving"}
                  onCheckedChange={(checked) => update("projectUpdates", checked)}
                />
              </div>
              <div className="lq-workspace-row">
                <div>
                  <strong id={`${id}-digest`}>Weekly digest</strong>
                  <small>A summary of activity in your workspace.</small>
                </div>
                <Switch
                  aria-labelledby={`${id}-digest`}
                  checked={draft.weeklyDigest}
                  disabled={state === "saving"}
                  onCheckedChange={(checked) => update("weeklyDigest", checked)}
                />
              </div>
            </Panel>
          </div>
          <div className="lq-workspace-actions">
            <Button
              type="submit"
              aria-disabled={!dirty}
              loading={state === "saving"}
              loadingLabel="Saving changes…"
              complete={state === "saved"}
              completeLabel="Changes saved"
            >
              Save changes
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={!dirty || state === "saving"}
              onClick={() => {
                setDraft(saved);
                setState("idle");
                nameField.current?.focus();
              }}
            >
              Discard changes
            </Button>
          </div>
          <p className="lq-workspace-status" role="status" data-error={state === "error"}>
            {status}
          </p>
        </form>
        <Panel title="Directory preview" description="Your profile updates here as you type.">
          <span className="lq-workspace-avatar" aria-hidden>
            {initials}
          </span>
          <div>
            <strong>{draft.name.trim() || "Your name"}</strong>
            <p className="lq-workspace-muted">{draft.email}</p>
          </div>
          <p>{draft.bio || "Your bio will appear here."}</p>
        </Panel>
      </div>
    </Workspace>
  );
}
