"use client";

import { compareDates, parseTimestamp, TemplateDate } from "./date";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "../button";
import { Input } from "../input";
import { NativeSelect, NativeSelectOption } from "../select";
import { demoPosts, type BlogPost } from "./blog-data";
import { BlogPostTemplate } from "./template-blog-post";
import { Empty, Pages, Workspace } from "./workspace";
import "./editorial.css";

export type { BlogPost, BlogSection } from "./blog-data";
export type BlogTemplateProps = {
  title?: string;
  posts?: readonly BlogPost[];
  articleHref?: (post: BlogPost) => string;
  onOpenArticle?: (post: BlogPost) => void;
};

export function BlogTemplate({
  title = "Field Notes",
  posts = demoPosts,
  articleHref,
  onOpenArticle,
}: BlogTemplateProps) {
  const archiveId = useId();
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const [order, setOrder] = useState("newest");
  const [page, setPage] = useState(0);
  const [readingSlug, setReadingSlug] = useState<string | null>(null);
  const opener = useRef<string | null>(null);
  const links = useRef(new Map<string, HTMLElement>());
  const searchField = useRef<HTMLInputElement>(null);
  const reading = posts.find((post) => post.slug === readingSlug);
  const topics = [...new Set(posts.map((post) => post.topic))].sort();
  if (readingSlug !== null && !reading) setReadingSlug(null);
  if (topic !== null && !topics.includes(topic)) {
    setTopic(null);
    setPage(0);
  }

  useEffect(() => {
    if (readingSlug === null && opener.current !== null) {
      const target = links.current.get(opener.current) ?? searchField.current;
      if (target && target.ownerDocument.activeElement === target.ownerDocument.body)
        target.focus();
      opener.current = null;
    }
  }, [readingSlug]);

  const search = query.trim().toLowerCase();
  const dateDirection = order === "oldest" ? 1 : -1;
  const matches = posts
    .filter(
      (post) =>
        (topic === null || topic === post.topic) &&
        `${post.title} ${post.summary} ${post.author} ${post.topic}`.toLowerCase().includes(search),
    )
    .sort((a, b) =>
      order === "title"
        ? a.title.localeCompare(b.title)
        : compareDates(a.published, b.published, dateDirection),
    );
  const pages = Math.max(1, Math.ceil(matches.length / 4));
  const currentPage = Math.min(page, pages - 1);
  if (currentPage !== page) setPage(currentPage);
  const visible = matches.slice(currentPage * 4, currentPage * 4 + 4);
  const feature =
    currentPage === 0 &&
    topic === null &&
    query.trim() === "" &&
    order === "newest" &&
    visible[0] &&
    parseTimestamp(visible[0].published) !== null
      ? visible[0]
      : undefined;

  function articleButton(post: BlogPost) {
    const content = (
      <>
        {post.title}
        <ArrowUpRight size={17} aria-hidden />
      </>
    );
    const label = `Read ${post.title}`;
    return articleHref ? (
      <a
        className="lq-editorial-story-link"
        href={articleHref(post)}
        aria-label={label}
        onClick={() => onOpenArticle?.(post)}
      >
        {content}
      </a>
    ) : (
      <button
        className="lq-editorial-story-link"
        type="button"
        aria-label={label}
        ref={(node) => {
          if (node) links.current.set(post.slug, node);
          else links.current.delete(post.slug);
        }}
        onClick={() => {
          opener.current = post.slug;
          setReadingSlug(post.slug);
          onOpenArticle?.(post);
        }}
      >
        {content}
      </button>
    );
  }

  if (reading)
    return (
      <BlogPostTemplate
        brand={title}
        post={reading}
        focusOnMount
        onBack={() => setReadingSlug(null)}
      />
    );

  return (
    <Workspace
      brand={title}
      title="Notes on working with software"
      description="Field guides from the people who design, build, and maintain digital products."
      className="lq-editorial lq-journal"
      navigation={
        <nav className="lq-workspace-nav" aria-label="Journal sections">
          <a href={`#${archiveId}`}>Article archive</a>
        </nav>
      }
    >
      {feature && (
        <article className="lq-journal-lead">
          <div className="lq-journal-lead-copy">
            <div className="lq-journal-meta">
              <span>Latest article</span>
              <span>{feature.topic}</span>
            </div>
            <h2>{articleButton(feature)}</h2>
            <p>{feature.summary}</p>
            <div className="lq-journal-byline">
              <span>{feature.author}</span>
              <TemplateDate value={feature.published} />
              <span>{feature.readingMinutes} min read</span>
            </div>
          </div>
          {feature.sections.length > 0 && (
            <div className="lq-journal-lead-cover">
              <div className="lq-journal-lead-sheet">
                <p>Inside this article</p>
                <ol>
                  {feature.sections.slice(0, 3).map((section, index) => (
                    <li key={index}>{section.heading}</li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </article>
      )}
      <section
        className="lq-journal-archive"
        id={archiveId}
        aria-labelledby={`${archiveId}-heading`}
      >
        <header>
          <h2 id={`${archiveId}-heading`}>Article archive</h2>
          <p role="status">
            {matches.length} {matches.length === 1 ? "article" : "articles"} found
          </p>
        </header>
        <div className="lq-journal-controls">
          <div className="lq-workspace-filters">
            <label className="lq-workspace-field lq-workspace-search">
              <span>Find an article</span>
              <Input
                ref={searchField}
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(0);
                }}
                placeholder="Search by title, author, or subject"
              />
            </label>
            <label className="lq-workspace-field">
              <span>Sort by</span>
              <NativeSelect
                value={order}
                onChange={(event) => {
                  setOrder(event.target.value);
                  setPage(0);
                }}
              >
                <NativeSelectOption value="newest">Newest first</NativeSelectOption>
                <NativeSelectOption value="oldest">Oldest first</NativeSelectOption>
                <NativeSelectOption value="title">Article title</NativeSelectOption>
              </NativeSelect>
            </label>
          </div>
          <div className="lq-workspace-pillbar" role="group" aria-label="Article topics">
            <Button
              size="sm"
              variant={topic === null ? "soft" : "ghost"}
              aria-pressed={topic === null}
              onClick={() => {
                setTopic(null);
                setPage(0);
              }}
            >
              All topics
            </Button>
            {topics.map((item) => (
              <Button
                size="sm"
                key={item}
                variant={topic === item ? "soft" : "ghost"}
                aria-pressed={topic === item}
                onClick={() => {
                  setTopic(item);
                  setPage(0);
                }}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
        {matches.length ? (
          <div className="lq-journal-list">
            {(feature ? visible.slice(1) : visible).map((post) => (
              <article className="lq-journal-entry" key={post.slug}>
                <div className="lq-journal-meta">
                  <span>{post.topic}</span>
                  <TemplateDate value={post.published} />
                </div>
                <div className="lq-journal-entry-copy">
                  <h3>{articleButton(post)}</h3>
                  <p>{post.summary}</p>
                  <div className="lq-journal-byline">
                    <span>{post.author}</span>
                    <span>{post.readingMinutes} min read</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <Empty>No articles match your search and topic.</Empty>
        )}
        {pages > 1 && <Pages index={currentPage} count={pages} onChange={setPage} />}
      </section>
    </Workspace>
  );
}
