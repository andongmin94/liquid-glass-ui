"use client";

import { useEffect, useId, useRef } from "react";
import { ArrowLeft } from "lucide-react";
import { demoPosts, formatPublishedDate, type BlogPost } from "./blog-data";
import { Workspace } from "./workspace";
import "./editorial.css";

export type { BlogPost, BlogSection } from "./blog-data";
export type BlogPostTemplateProps = {
  post?: BlogPost;
  brand?: string;
  backHref?: string;
  onBack?: () => void;
  focusOnMount?: boolean;
};

export function BlogPostTemplate({
  post = demoPosts[0],
  brand = "Field Notes",
  backHref,
  onBack,
  focusOnMount,
}: BlogPostTemplateProps) {
  const id = useId();
  const start = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focusOnMount) start.current?.focus();
  }, [focusOnMount, post.slug]);
  const backLabel = (
    <>
      <ArrowLeft size={16} aria-hidden />
      Back to articles
    </>
  );

  return (
    <Workspace
      brand={brand}
      className="lq-editorial lq-reader"
      navigation={
        backHref ? (
          <a className="lq-editorial-back" href={backHref} tabIndex={0}>
            {backLabel}
          </a>
        ) : (
          onBack && (
            <button type="button" className="lq-editorial-back" onClick={onBack}>
              {backLabel}
            </button>
          )
        )
      }
      intro={
        <header className="lq-reader-masthead">
          <div className="lq-journal-meta">
            <span>{post.topic}</span>
            <span>{post.readingMinutes} min read</span>
          </div>
          <h1 id={`${id}-title`} ref={start} tabIndex={-1}>
            {post.title}
          </h1>
          <p className="lq-reader-dek">{post.summary}</p>
          <div className="lq-journal-byline">
            <strong>{post.author}</strong>
            <time dateTime={post.published}>{formatPublishedDate(post.published)}</time>
          </div>
        </header>
      }
    >
      <div className="lq-reader-layout">
        {post.sections.length > 0 && (
          <nav className="lq-reader-contents" aria-label="Article contents">
            <p>On this page</p>
            <ol>
              {post.sections.map((section, index) => (
                <li key={index}>
                  <a href={`#${id}-section-${index}`} tabIndex={0}>
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <article className="lq-reader-copy" aria-labelledby={`${id}-title`}>
          {post.sections.map((section, index) => (
            <section id={`${id}-section-${index}`} key={index}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
              {!!section.points?.length && (
                <ul>
                  {section.points.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </div>
    </Workspace>
  );
}
