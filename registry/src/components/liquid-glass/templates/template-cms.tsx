"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
} from "../alert-dialog";
import { Badge } from "../badge";
import { Button } from "../button";
import { Input } from "../input";
import { NativeSelect, NativeSelectOption } from "../select";
import { Textarea } from "../textarea";
import { Empty, localSave, Panel, reconcileSaved, Workspace } from "./workspace";

export type ArticleStatus = "Draft" | "In review" | "Published";
export type CmsArticle = {
  id: string;
  title: string;
  description: string;
  body: string;
  status: ArticleStatus;
};
export type CmsDraft = Omit<CmsArticle, "id"> & { id?: string };
export type CmsTemplateProps = {
  initialArticles?: readonly CmsArticle[];
  onSave?: (article: CmsDraft) => CmsArticle | Promise<CmsArticle>;
};

const statuses: ArticleStatus[] = ["Draft", "In review", "Published"];
const newArticle: CmsDraft = { title: "", description: "", body: "", status: "Draft" };
const demoArticles: CmsArticle[] = [
  {
    id: "release",
    title: "A better way to review releases",
    status: "Published",
    description: "Use a short, shared checklist to keep release reviews moving.",
    body: "A good review starts with a clear owner. Put the person making the decision and the person checking the details at the top of the checklist.\n\nWrite down the changes you can see, the risks you can test, and the questions that remain. Share the checklist before your release meeting.",
  },
  {
    id: "onboarding",
    title: "The first week in Signal",
    status: "In review",
    description: "A field guide for someone opening a new workspace for the first time.",
    body: "Start with a single team goal. Then invite the people who will use the workspace this week, and give everyone one real task to do.",
  },
  {
    id: "records",
    title: "Keeping a useful project archive",
    status: "Draft",
    description: "What to keep, who decides, and when to revisit it.",
    body: "An archive helps your team recover context. Save the pieces that explain a decision and make future changes easier.",
  },
  {
    id: "handoff",
    title: "Moving work between time zones",
    status: "Draft",
    description: "Small habits that make handoffs easier to pick up.",
    body: "Leave a short handoff with the current status, the next action, and enough context for the next person to get started.",
  },
];

async function saveLocalArticle(article: CmsDraft): Promise<CmsArticle> {
  await localSave();
  return { ...article, id: article.id ?? crypto.randomUUID() };
}

export function CmsTemplate({
  initialArticles = demoArticles,
  onSave = saveLocalArticle,
}: CmsTemplateProps) {
  const guard = useRef(false);
  const titleField = useRef<HTMLInputElement>(null);
  const [articles, setArticles] = useState([...initialArticles]);
  const [draft, setDraft] = useState<CmsDraft>(initialArticles[0] ?? newArticle);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [mode, setMode] = useState<"edit" | "preview">("edit");
  const [pendingSelection, setPendingSelection] = useState<CmsDraft | null>(null);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const original = articles.find((article) => article.id === draft.id) ?? newArticle;
  const dirty =
    draft.title !== original.title ||
    draft.description !== original.description ||
    draft.body !== original.body ||
    draft.status !== original.status;
  function matches(article: CmsArticle, text: string, status: string) {
    return (
      (status === "all" || status === article.status) &&
      `${article.title} ${article.description}`.toLowerCase().includes(text.trim().toLowerCase())
    );
  }
  const shown = articles.filter((article) => matches(article, query, filter));
  const outside = draft.id
    ? !shown.some((article) => article.id === draft.id)
    : Boolean(query.trim() || filter !== "all");

  function changeFilters(text: string, status: string) {
    setQuery(text);
    setFilter(status);
    if (dirty) return;
    const results = articles.filter((article) => matches(article, text, status));
    if (results.length && !results.some((article) => article.id === draft.id)) {
      openArticle(results[0]);
    }
  }

  function openArticle(article: CmsDraft) {
    if (!article.id) {
      setQuery("");
      setFilter("all");
    }
    setDraft(article);
    setMode("edit");
    setState("idle");
  }

  function select(article: CmsDraft) {
    if (guard.current) return;
    if (article.id === draft.id) {
      // Return from preview without replacing the draft with its saved version.
      setMode("edit");
    } else {
      if (dirty) {
        setPendingSelection(article);
        return;
      }
      openArticle(article);
    }
    // Preview mode mounts the title field only after switching back to edit.
    requestAnimationFrame(() => titleField.current?.focus());
  }

  function update(patch: Partial<CmsDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
    setState("idle");
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (guard.current || !dirty || !draft.title.trim()) return;
    guard.current = true;
    setState("saving");
    try {
      const saved = await onSave({
        ...draft,
        title: draft.title.trim(),
        description: draft.description.trim(),
      });
      setArticles((current) => reconcileSaved(current, saved, draft.id));
      if (!matches(saved, query, filter)) {
        setQuery("");
        setFilter("all");
      }
      setDraft(saved);
      setState("saved");
    } catch {
      setState("error");
    } finally {
      guard.current = false;
    }
  }

  const status = {
    idle: dirty ? "Unsaved changes" : "No unsaved changes",
    saving: "Saving article…",
    saved: "Article saved.",
    error: "Save failed. Your edits are available to retry.",
  }[state];

  return (
    <Workspace
      brand="Signal Publishing"
      title="Content workspace"
      description="Find articles, update their publishing status, and preview a draft before saving."
      actions={
        <Button onClick={() => select(newArticle)} disabled={!draft.id || state === "saving"}>
          New article
        </Button>
      }
    >
      <div className="lq-workspace-split" data-list-first="true">
        <Panel
          title="Articles"
          description={`${shown.length} ${shown.length === 1 ? "article" : "articles"} in this view`}
        >
          <label className="lq-workspace-field">
            <span>Search articles</span>
            <Input
              type="search"
              value={query}
              disabled={state === "saving"}
              onChange={(event) => changeFilters(event.target.value, filter)}
              placeholder="Title or description"
            />
          </label>
          <label className="lq-workspace-field">
            <span>Publishing status</span>
            <NativeSelect
              value={filter}
              disabled={state === "saving"}
              onChange={(event) => changeFilters(query, event.target.value)}
            >
              <NativeSelectOption value="all">All statuses</NativeSelectOption>
              {statuses.map((item) => (
                <NativeSelectOption key={item}>{item}</NativeSelectOption>
              ))}
            </NativeSelect>
          </label>
          {shown.length ? (
            <ul className="lq-workspace-list lq-workspace-scroll">
              {shown.map((article) => (
                <li key={article.id}>
                  <Button
                    className="lq-workspace-pick"
                    variant="ghost"
                    aria-pressed={article.id === draft.id}
                    disabled={state === "saving"}
                    onClick={() => select(article)}
                  >
                    <span>
                      {article.title}
                      <small>{article.status}</small>
                    </span>
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>No articles match this view.</Empty>
          )}
        </Panel>
        <Panel
          title={outside || draft.id ? "Article editor" : "New article"}
          action={
            !outside && (
              <div className="lq-workspace-pillbar" role="group" aria-label="Editor view">
                <Button
                  size="sm"
                  variant={mode === "edit" ? "default" : "ghost"}
                  aria-pressed={mode === "edit"}
                  onClick={() => setMode("edit")}
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant={mode === "preview" ? "default" : "ghost"}
                  aria-pressed={mode === "preview"}
                  onClick={() => setMode("preview")}
                >
                  Preview
                </Button>
              </div>
            )
          }
        >
          <AlertDialog
            open={pendingSelection !== null}
            onOpenChange={(open) => {
              if (!open) setPendingSelection(null);
            }}
          >
            <AlertDialogContent finalFocus={() => titleField.current ?? true}>
              <AlertDialogTitle>Discard unsaved changes?</AlertDialogTitle>
              <AlertDialogDescription>
                Opening {pendingSelection?.title || "a new article"} will discard your edits.
              </AlertDialogDescription>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep editing</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    if (pendingSelection) openArticle(pendingSelection);
                  }}
                >
                  Discard and continue
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          {outside ? (
            <div className="lq-workspace-form">
              <p role="status">
                {dirty
                  ? "Your unsaved draft is outside these filters. Clear filters to resume editing."
                  : "No matching article selected."}
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setQuery("");
                  setFilter("all");
                  setMode("edit");
                  requestAnimationFrame(() => titleField.current?.focus());
                }}
              >
                Clear filters
              </Button>
            </div>
          ) : mode === "preview" ? (
            <article className="lq-workspace-copy">
              <div>
                <Badge variant="outline">{draft.status}</Badge>
              </div>
              <h3 className="lq-workspace-subhead">{draft.title || "Untitled article"}</h3>
              {draft.description && <p className="lq-workspace-muted">{draft.description}</p>}
              {draft.body.trim() ? (
                draft.body
                  .split(/\n\s*\n/)
                  .filter(Boolean)
                  .map((paragraph, index) => <p key={index}>{paragraph}</p>)
              ) : (
                <p>Add some article content to preview it here.</p>
              )}
            </article>
          ) : (
            <form className="lq-workspace-form" onSubmit={save}>
              <label className="lq-workspace-field">
                <span>Article title</span>
                <Input
                  ref={titleField}
                  required
                  maxLength={160}
                  pattern=".*\S.*"
                  readOnly={state === "saving"}
                  value={draft.title}
                  onChange={(event) => update({ title: event.target.value })}
                />
              </label>
              <label className="lq-workspace-field">
                <span>Description</span>
                <Textarea
                  maxLength={300}
                  rows={2}
                  readOnly={state === "saving"}
                  value={draft.description}
                  onChange={(event) => update({ description: event.target.value })}
                />
              </label>
              <label className="lq-workspace-field">
                <span>Article body</span>
                <Textarea
                  rows={7}
                  readOnly={state === "saving"}
                  value={draft.body}
                  onChange={(event) => update({ body: event.target.value })}
                />
              </label>
              <label className="lq-workspace-field">
                <span>Status</span>
                <NativeSelect
                  value={draft.status}
                  disabled={state === "saving"}
                  onChange={(event) => update({ status: event.target.value as ArticleStatus })}
                >
                  {statuses.map((item) => (
                    <NativeSelectOption key={item}>{item}</NativeSelectOption>
                  ))}
                </NativeSelect>
              </label>
              <div className="lq-workspace-actions">
                <Button
                  type="submit"
                  loading={state === "saving"}
                  loadingLabel="Saving article…"
                  complete={state === "saved"}
                  completeLabel="Article saved"
                  aria-disabled={!dirty}
                >
                  Save article
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={!dirty || state === "saving"}
                  onClick={() => {
                    setDraft(original);
                    setState("idle");
                    titleField.current?.focus();
                  }}
                >
                  Cancel changes
                </Button>
              </div>
            </form>
          )}
          {!outside && (
            <p className="lq-workspace-status" role="status" data-error={state === "error"}>
              {status}
            </p>
          )}
        </Panel>
      </div>
    </Workspace>
  );
}
