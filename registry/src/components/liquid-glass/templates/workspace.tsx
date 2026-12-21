"use client";

import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "../button";
import { GlassSurface } from "../glass-theme";
import "./template.css";

type WorkspaceProps = {
  children: ReactNode;
  brand: string;
  navigation?: ReactNode;
  className?: string;
} & (
  | { title: string; description: string; actions?: ReactNode; intro?: never }
  | {
      intro: ReactNode;
      title?: never;
      description?: never;
      actions?: never;
    }
);

export function Workspace({
  children,
  brand,
  title,
  description,
  actions,
  navigation,
  intro,
  className = "",
}: WorkspaceProps) {
  return (
    <section data-lq className={`lq-workspace ${className}`}>
      <header className="lq-workspace-chrome">
        <GlassSurface aria-hidden className="lq-workspace-glass" />
        <div className="lq-workspace-chrome-inner">
          <span className="lq-workspace-brand">
            <i aria-hidden="true" />
            {brand}
          </span>
          {navigation}
        </div>
      </header>
      <div className="lq-workspace-body">
        {intro ?? (
          <header className="lq-workspace-heading">
            <div>
              <h1>{title}</h1>
              <p>{description}</p>
            </div>
            {actions && <div className="lq-workspace-actions">{actions}</div>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

export function Panel({
  title,
  description,
  action,
  children,
  className = "",
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`lq-workspace-panel ${className}`}>
      {(title || description || action) && (
        <header className="lq-workspace-panel-heading">
          <div>
            {title && <h2>{title}</h2>}
            {description && <p>{description}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

export function Metrics({
  items,
}: {
  items: readonly { label: string; value: ReactNode; detail?: string }[];
}) {
  return (
    <dl className="lq-workspace-metrics">
      {items.map(({ label, value, detail }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd className="lq-workspace-metric-value">{value}</dd>
          {detail && <dd className="lq-workspace-muted">{detail}</dd>}
        </div>
      ))}
    </dl>
  );
}

export function Pages({
  index,
  count,
  onChange,
}: {
  index: number;
  count: number;
  onChange: (index: number) => void;
}) {
  return (
    <nav aria-label="Pagination" className="lq-workspace-pages">
      <Button
        size="sm"
        variant="outline"
        aria-label="Previous page"
        aria-disabled={index === 0}
        onClick={() => onChange(index - 1)}
      >
        <ArrowLeft size={15} aria-hidden />
      </Button>
      <span aria-live="polite">
        Page {index + 1} of {count}
      </span>
      <Button
        size="sm"
        variant="outline"
        aria-label="Next page"
        aria-disabled={index >= count - 1}
        onClick={() => onChange(index + 1)}
      >
        <ArrowRight size={15} aria-hidden />
      </Button>
    </nav>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return (
    <p className="lq-workspace-empty" role="status">
      {children}
    </p>
  );
}

export function localSave() {
  return new Promise<void>((resolve) => setTimeout(resolve, 650));
}

export function reconcileSaved<T extends { id: string }>(
  items: readonly T[],
  saved: T,
  previousId = saved.id,
) {
  const existing =
    items.find((item) => item.id === previousId) ?? items.find((item) => item.id === saved.id);
  if (!existing) return [saved, ...items];
  return items.flatMap((item) =>
    item === existing ? [saved] : item.id === saved.id ? [] : [item],
  );
}
