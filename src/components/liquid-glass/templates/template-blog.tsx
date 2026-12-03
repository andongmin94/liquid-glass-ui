"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "../badge";
import { Button } from "../button";
import { Input } from "../input";
import { NativeSelect, NativeSelectOption } from "../select";
import { demoPosts, formatPublishedDate, type BlogPost } from "./blog-data";
import { BlogPostTemplate } from "./template-blog-post";
import { Empty, Pages, Panel, Workspace } from "./workspace";

export type { BlogPost, BlogSection } from "./blog-data";
export type BlogTemplateProps = { title?: string; posts?: readonly BlogPost[]; articleHref?: (post: BlogPost) => string; onOpenArticle?: (post: BlogPost) => void };

export function BlogTemplate({ title = "Field Notes", posts = demoPosts, articleHref, onOpenArticle }: BlogTemplateProps) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const [order, setOrder] = useState("newest");
  const [page, setPage] = useState(0);
  const [reading, setReading] = useState<BlogPost | null>(null);
  const opener = useRef<string | null>(null);
  const links = useRef(new Map<string, HTMLElement>());
  useEffect(() => {
    if (!reading && opener.current) {
      links.current.get(opener.current)?.focus();
      opener.current = null;
    }
  }, [reading]);

  const topics = [...new Set(posts.map(post => post.topic))].sort();
  const matches = posts.filter(post => (topic === null || topic === post.topic) && `${post.title} ${post.summary} ${post.author}`.toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => order === "title" ? a.title.localeCompare(b.title) : order === "oldest" ? a.published.localeCompare(b.published) : b.published.localeCompare(a.published));
  const pages = Math.max(1, Math.ceil(matches.length / 4));
  const currentPage = Math.min(page, pages - 1);

  if (reading) return <BlogPostTemplate brand={title} post={reading} focusOnMount onBack={() => setReading(null)} />;

  return <Workspace brand={title} title="Notes on working with software" description="Stories and field guides from the people who design, build, and maintain digital products.">
    <Panel title="Article archive" description={`${matches.length} ${matches.length === 1 ? "article" : "articles"} found`}>
      <div className="lq-workspace-filters">
        <label className="lq-workspace-field lq-workspace-search"><span>Find an article</span><Input type="search" value={query} onChange={event => { setQuery(event.target.value); setPage(0); }} placeholder="Search by title, author, or subject" /></label>
        <label className="lq-workspace-field"><span>Sort by</span><NativeSelect value={order} onChange={event => { setOrder(event.target.value); setPage(0); }}><NativeSelectOption value="newest">Newest first</NativeSelectOption><NativeSelectOption value="oldest">Oldest first</NativeSelectOption><NativeSelectOption value="title">Article title</NativeSelectOption></NativeSelect></label>
      </div>
      <div className="lq-workspace-pillbar" role="group" aria-label="Article topics">
        <Button size="sm" variant={topic === null ? "default" : "ghost"} aria-pressed={topic === null} onClick={() => { setTopic(null); setPage(0); }}>All topics</Button>
        {topics.map(item => <Button size="sm" key={item} variant={topic === item ? "default" : "ghost"} aria-pressed={topic === item} onClick={() => { setTopic(item); setPage(0); }}>{item}</Button>)}
      </div>
    </Panel>
    {matches.length ? <div className="lq-workspace-grid">{matches.slice(currentPage * 4, currentPage * 4 + 4).map(post => <Panel key={post.slug} title={post.title} description={post.summary}>
      <div className="lq-workspace-inline"><Badge variant="outline">{post.topic}</Badge><span className="lq-workspace-muted">{post.author} · <time dateTime={post.published}>{formatPublishedDate(post.published)}</time></span></div>
      <div>{articleHref ? <a className="lq-workspace-link" href={articleHref(post)} aria-label={`Read ${post.title}`} onClick={() => onOpenArticle?.(post)}>Read article</a> : <Button ref={node => { if (node) links.current.set(post.slug, node); else links.current.delete(post.slug); }} size="sm" variant="outline" aria-label={`Read ${post.title}`} onClick={() => { opener.current = post.slug; setReading(post); onOpenArticle?.(post); }}>Read article</Button>}</div>
    </Panel>)}</div> : <Empty>No articles match your search and topic.</Empty>}
    {pages > 1 && <Pages index={currentPage} count={pages} onChange={setPage} />}
  </Workspace>;
}
