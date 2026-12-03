"use client";

import { useEffect, useId, useRef } from "react";
import { Badge } from "../badge";
import { Button } from "../button";
import { demoPosts, formatPublishedDate, type BlogPost } from "./blog-data";
import { Panel, Workspace } from "./workspace";

export type { BlogPost, BlogSection } from "./blog-data";
export type BlogPostTemplateProps = { post?: BlogPost; brand?: string; backHref?: string; onBack?: () => void; focusOnMount?: boolean };

export function BlogPostTemplate({ post = demoPosts[0], brand = "Field Notes", backHref, onBack, focusOnMount }: BlogPostTemplateProps) {
  const id = useId();
  const start = useRef<HTMLDivElement>(null);
  useEffect(() => { if (focusOnMount) start.current?.focus(); }, [focusOnMount, post.slug]);

  return <Workspace brand={brand} title={post.title} description={post.summary} actions={backHref ? <a className="lq-workspace-link" href={backHref}>Back to articles</a> : onBack && <Button variant="outline" onClick={onBack}>Back to articles</Button>}>
    <div ref={start} tabIndex={-1} role="group" aria-label={post.title} className="lq-workspace-inline"><Badge variant="outline">{post.topic}</Badge><span>{post.author}</span><time className="lq-workspace-muted" dateTime={post.published}>{formatPublishedDate(post.published)}</time><span className="lq-workspace-muted">{post.readingMinutes} min read</span></div>
    <div className="lq-workspace-article">
      <Panel title="Contents"><nav aria-label="Article contents"><ul>{post.sections.map((section, index) => <li key={`${section.heading}-${index}`}><a href={`#${id}-section-${index}`}>{section.heading}</a></li>)}</ul></nav></Panel>
      <Panel><article className="lq-workspace-copy">{post.sections.map((section, index) => <section className="lq-workspace-copy" id={`${id}-section-${index}`} key={`${section.heading}-${index}`}>
        <h2 className="lq-workspace-subhead">{section.heading}</h2>
        {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
        {!!section.points?.length && <ul>{section.points.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ul>}
      </section>)}</article></Panel>
    </div>
  </Workspace>;
}
