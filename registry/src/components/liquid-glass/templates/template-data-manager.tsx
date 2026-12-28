"use client";

import { useRef, useState, type FormEvent, type RefObject } from "react";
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
import { Checkbox } from "../checkbox";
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
import { NativeSelect, NativeSelectOption } from "../select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table";
import { Empty, localSave, Metrics, Pages, Panel, reconcileSaved, Workspace } from "./workspace";

export type RecordStatus = "Active" | "Pending" | "Archived";
export type WorkspaceRecord = {
  id: string;
  name: string;
  owner: string;
  status: RecordStatus;
  updated: string;
};
export type RecordDraft = { id?: string; name: string; owner: string; status: RecordStatus };
export type DataManagerTemplateProps = {
  initialRecords?: readonly WorkspaceRecord[];
  onSave?: (draft: RecordDraft) => WorkspaceRecord | Promise<WorkspaceRecord>;
  onDelete?: (records: readonly WorkspaceRecord[]) => void | Promise<void>;
};

const statuses: RecordStatus[] = ["Active", "Pending", "Archived"];
const demoRecords: WorkspaceRecord[] = [
  {
    id: "R-128",
    name: "Aurora research panel",
    owner: "Inez Pérez",
    status: "Active",
    updated: "2026-10-05",
  },
  {
    id: "R-129",
    name: "Studio partner directory",
    owner: "Nao Park",
    status: "Active",
    updated: "2026-10-04",
  },
  {
    id: "R-130",
    name: "Product release brief",
    owner: "Owen Bell",
    status: "Pending",
    updated: "2026-10-03",
  },
  {
    id: "R-131",
    name: "Enterprise feedback collection",
    owner: "Inez Pérez",
    status: "Archived",
    updated: "2026-10-02",
  },
  {
    id: "R-132",
    name: "Template license inventory",
    owner: "Owen Bell",
    status: "Active",
    updated: "2026-10-01",
  },
  {
    id: "R-133",
    name: "Quarterly adoption survey",
    owner: "Nao Park",
    status: "Pending",
    updated: "2026-09-29",
  },
  {
    id: "R-134",
    name: "Onboarding playbook and accessibility research archive",
    owner: "Nao Park",
    status: "Archived",
    updated: "2026-09-23",
  },
];

const emptyDraft: RecordDraft = { name: "", owner: "", status: "Active" };
const dateFormat = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

async function saveLocalRecord(draft: RecordDraft): Promise<WorkspaceRecord> {
  await localSave();
  return {
    ...draft,
    id: draft.id ?? crypto.randomUUID(),
    updated: new Date().toISOString().slice(0, 10),
  };
}

function RecordEditor({
  record,
  save,
  fallbackFocus,
}: {
  record?: WorkspaceRecord;
  save: (draft: RecordDraft) => Promise<void>;
  fallbackFocus: RefObject<HTMLInputElement | null>;
}) {
  const submitting = useRef(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const baseline = record ?? emptyDraft;
  const [draft, setDraft] = useState<RecordDraft>(baseline);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const nameInput = useRef<HTMLInputElement>(null);
  const dirty =
    draft.name !== baseline.name ||
    draft.owner !== baseline.owner ||
    draft.status !== baseline.status;
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || !draft.name.trim() || !draft.owner.trim()) return;
    submitting.current = true;
    setPending(true);
    setError("");
    try {
      const { id, status } = draft;
      await save({
        ...(id === undefined ? {} : { id }),
        name: draft.name.trim(),
        owner: draft.owner.trim(),
        status,
      });
      setOpen(false);
    } catch {
      setError("Save failed. Try again.");
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  function finalFocus() {
    const target = trigger.current;
    if (!target?.isConnected) return fallbackFocus.current;
    // The dialog's portal may clean up while the row is still connected.
    queueMicrotask(() => {
      if (!target.isConnected) fallbackFocus.current?.focus();
    });
    return target;
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (submitting.current) return;
        if (!next && dirty) {
          setConfirmDiscard(true);
          return;
        }
        if (next) {
          setDraft(baseline);
          setError("");
        }
        setOpen(next);
      }}
    >
      <DialogTrigger
        ref={(node) => {
          if (node) trigger.current = node;
        }}
        render={
          <Button
            variant={record ? "ghost" : "default"}
            size={record ? "sm" : "default"}
            aria-label={record ? `Edit ${record.name}` : undefined}
          />
        }
      >
        {record ? "Edit" : "New record"}
      </DialogTrigger>
      <DialogContent showCloseButton={!pending} finalFocus={finalFocus}>
        <DialogHeader className="pe-12">
          <DialogTitle>{record ? "Edit record" : "Create record"}</DialogTitle>
          <DialogDescription>
            {record
              ? "Update this record in your workspace."
              : "Add an item to your workspace records."}
          </DialogDescription>
        </DialogHeader>
        <form className="lq-template-dialog-form" onSubmit={submit}>
          <label className="lq-template-dialog-field">
            <span>Record name</span>
            <Input
              required
              ref={nameInput}
              maxLength={120}
              pattern=".*\S.*"
              value={draft.name}
              readOnly={pending}
              onChange={(event) => setDraft({ ...draft, name: event.target.value })}
            />
          </label>
          <label className="lq-template-dialog-field">
            <span>Owner</span>
            <Input
              required
              maxLength={100}
              pattern=".*\S.*"
              value={draft.owner}
              readOnly={pending}
              onChange={(event) => setDraft({ ...draft, owner: event.target.value })}
            />
          </label>
          <label className="lq-template-dialog-field">
            <span>Status</span>
            <NativeSelect
              value={draft.status}
              disabled={pending}
              onChange={(event) =>
                setDraft({ ...draft, status: event.target.value as RecordStatus })
              }
            >
              {statuses.map((status) => (
                <NativeSelectOption key={status}>{status}</NativeSelectOption>
              ))}
            </NativeSelect>
          </label>
          <p className="lq-template-dialog-error" role="status">
            {error}
          </p>
          <div className="lq-template-dialog-footer">
            <DialogClose render={<Button type="button" variant="outline" disabled={pending} />}>
              Cancel
            </DialogClose>
            <Button type="submit" loading={pending} loadingLabel="Saving record…">
              Save record
            </Button>
          </div>
        </form>
        <AlertDialog open={confirmDiscard} onOpenChange={setConfirmDiscard}>
          <AlertDialogContent finalFocus={nameInput}>
            <AlertDialogTitle>Discard changes?</AlertDialogTitle>
            <AlertDialogDescription>
              Closing the editor will discard your unsaved changes to this record.
            </AlertDialogDescription>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep editing</AlertDialogCancel>
              <AlertDialogAction onClick={() => setOpen(false)}>Discard changes</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DialogContent>
    </Dialog>
  );
}

export function DataManagerTemplate({
  initialRecords = demoRecords,
  onSave = saveLocalRecord,
  onDelete = localSave,
}: DataManagerTemplateProps) {
  const deletion = useRef(false);
  const searchField = useRef<HTMLInputElement>(null);
  const [records, setRecords] = useState([...initialRecords]);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [order, setOrder] = useState<"updated" | "name" | "owner">("updated");
  const [page, setPage] = useState(0);
  const [notice, setNotice] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const visible = records
    .filter(
      (record) =>
        (status === "all" || status === record.status) &&
        `${record.name} ${record.owner} ${record.id}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) =>
      order === "updated"
        ? Date.parse(b.updated) - Date.parse(a.updated)
        : a[order].localeCompare(b[order]),
    );
  const selectedRecords = visible.filter((record) => selected.has(record.id));
  const pageCount = Math.max(1, Math.ceil(visible.length / 5));
  const pageIndex = Math.min(page, pageCount - 1);
  if (page !== pageIndex) setPage(pageIndex);
  const pageRecords = visible.slice(pageIndex * 5, pageIndex * 5 + 5);
  const pageChecked = pageRecords.filter((record) => selected.has(record.id)).length;

  function check(ids: readonly string[], checked: boolean) {
    setSelected((current) => {
      const updated = new Set(current);
      for (const id of ids) {
        if (checked) updated.add(id);
        else updated.delete(id);
      }
      return updated;
    });
  }

  async function persist(draft: RecordDraft) {
    const saved = await onSave(draft);
    setRecords((current) => reconcileSaved(current, saved, draft.id));
    if (draft.id) check([draft.id], false);
    setNotice(`${saved.name} saved.`);
  }

  async function remove() {
    if (deletion.current || !selectedRecords.length) return;
    deletion.current = true;
    setDeleteBusy(true);
    setDeleteError("");
    const snapshot = new Set(selectedRecords.map((record) => record.id));
    try {
      await onDelete(selectedRecords);
      setRecords((current) => current.filter((record) => !snapshot.has(record.id)));
      check([...snapshot], false);
      setNotice(`Removed ${snapshot.size} ${snapshot.size === 1 ? "record" : "records"}.`);
      setDeleteOpen(false);
    } catch {
      setDeleteError("Delete failed. Try again.");
    } finally {
      deletion.current = false;
      setDeleteBusy(false);
    }
  }

  return (
    <Workspace
      brand="Records Office"
      title="Data manager"
      description="Search, update, and organize the records connected to your workspace."
      actions={<RecordEditor save={persist} fallbackFocus={searchField} />}
    >
      <Metrics
        items={[
          { label: "Records", value: records.length },
          { label: "Active", value: records.filter((record) => record.status === "Active").length },
          {
            label: "Pending review",
            value: records.filter((record) => record.status === "Pending").length,
          },
        ]}
      />
      <Panel
        title="All records"
        description={`${visible.length} ${visible.length === 1 ? "record" : "records"} match the current view.`}
      >
        <div className="lq-workspace-filters">
          <label className="lq-workspace-field lq-workspace-search">
            <span>Find records</span>
            <Input
              ref={searchField}
              type="search"
              value={query}
              placeholder="Search name, owner, or ID"
              onChange={(event) => {
                setQuery(event.target.value);
                setSelected(new Set());
                setPage(0);
              }}
            />
          </label>
          <label className="lq-workspace-field">
            <span>Status</span>
            <NativeSelect
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                setSelected(new Set());
                setPage(0);
              }}
            >
              <NativeSelectOption value="all">All statuses</NativeSelectOption>
              {statuses.map((item) => (
                <NativeSelectOption key={item}>{item}</NativeSelectOption>
              ))}
            </NativeSelect>
          </label>
          <label className="lq-workspace-field">
            <span>Sort by</span>
            <NativeSelect
              value={order}
              onChange={(event) => {
                setOrder(event.target.value as typeof order);
                setPage(0);
              }}
            >
              <NativeSelectOption value="updated">Recently updated</NativeSelectOption>
              <NativeSelectOption value="name">Name</NativeSelectOption>
              <NativeSelectOption value="owner">Owner</NativeSelectOption>
            </NativeSelect>
          </label>
        </div>
        <div className="lq-workspace-inline">
          <span aria-live="polite">{selectedRecords.length} selected</span>
          <Button
            variant="ghost"
            size="sm"
            disabled={!selectedRecords.length}
            onClick={() => setSelected(new Set())}
          >
            Clear selection
          </Button>
          <Dialog
            open={deleteOpen}
            onOpenChange={(next) => {
              if (!deletion.current && (!next || selectedRecords.length)) {
                setDeleteOpen(next);
                setDeleteError("");
              }
            }}
          >
            <DialogTrigger
              render={
                <Button size="sm" variant="outline" aria-disabled={!selectedRecords.length} />
              }
            >
              Delete selected
            </DialogTrigger>
            <DialogContent showCloseButton={!deleteBusy}>
              <DialogHeader className="pe-12">
                <DialogTitle>
                  Delete {selectedRecords.length}{" "}
                  {selectedRecords.length === 1 ? "record" : "records"}?
                </DialogTitle>
                <DialogDescription>
                  This removes the selected {selectedRecords.length === 1 ? "record" : "records"}{" "}
                  from your workspace.
                </DialogDescription>
              </DialogHeader>
              <ul
                className="max-h-40 overflow-y-auto text-sm [overflow-wrap:anywhere]"
                aria-label="Records to delete"
              >
                {selectedRecords.map((record) => (
                  <li key={record.id}>
                    {record.name} ({record.id})
                  </li>
                ))}
              </ul>
              <p className="lq-template-dialog-error" role="status">
                {deleteError}
              </p>
              <div className="lq-template-dialog-footer">
                <DialogClose render={<Button variant="outline" disabled={deleteBusy} />}>
                  Cancel
                </DialogClose>
                <Button
                  variant="destructive"
                  loading={deleteBusy}
                  loadingLabel="Deleting…"
                  onClick={remove}
                >
                  Delete records
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        {pageRecords.length ? (
          <Table
            containerProps={{
              className: "lq-workspace-table",
              role: "region",
              "aria-label": "Records table",
              tabIndex: 0,
            }}
          >
            <TableHeader>
              <TableRow>
                <TableHead>
                  <Checkbox
                    aria-label="Select page records"
                    checked={
                      pageChecked > 0 && pageChecked < pageRecords.length
                        ? "indeterminate"
                        : pageChecked === pageRecords.length
                    }
                    onCheckedChange={(checked) =>
                      check(
                        pageRecords.map((record) => record.id),
                        checked === true,
                      )
                    }
                  />
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Updated</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>
                    <Checkbox
                      aria-label={`Select ${record.name}`}
                      checked={selected.has(record.id)}
                      onCheckedChange={(checked) => check([record.id], checked === true)}
                    />
                  </TableCell>
                  <TableCell className="lq-workspace-name">
                    <strong>{record.name}</strong>
                  </TableCell>
                  <TableCell>{record.owner}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{record.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <time dateTime={record.updated}>
                      {dateFormat.format(new Date(record.updated))}
                    </time>
                  </TableCell>
                  <TableCell>
                    <RecordEditor record={record} save={persist} fallbackFocus={searchField} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <Empty>No records match this view.</Empty>
        )}
        {pageCount > 1 && <Pages index={pageIndex} count={pageCount} onChange={setPage} />}
        <p className="lq-workspace-status" role="status">
          {notice}
        </p>
      </Panel>
    </Workspace>
  );
}
