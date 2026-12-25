"use client";

import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock,
  Copy,
  Newspaper,
  Search,
  Sparkles,
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import rawPosts from "@/data/blog-posts.json";
import linkedinData from "@/data/linkedin.json";
import { resolveOsTarget } from "@/lib/osLinks";
import { useOs } from "./context";
import { RichLinkCard } from "./RichLinkCard";

type Post = {
  slug: string;
  channel: string;
  href: string;
  title: string;
  date: string;
  description: string;
  readingTime: string;
  tags: string[];
  category: string;
  image?: string;
  content: string;
};

const linkedinPosts: Post[] = linkedinData.posts.map((lp) => {
  const cleanLines = lp.rawText
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && l !== "·" && l !== "View analytics" && l !== "Boost" && !/^\d[\d,]* impressions$/.test(l));
  const snippetSource = cleanLines.find((l) => l.length > 45 && !l.startsWith("PR of ECM")) ?? cleanLines[0] ?? lp.author;
  const title = snippetSource.slice(0, 78) + (snippetSource.length > 78 ? "…" : "");
  const words = lp.rawText.trim().split(/\s+/).filter(Boolean).length;
  return {
    slug: `linkedin-${lp.index}`,
    channel: "linkedin",
    href: "https://www.linkedin.com/in/sugeethjsa/recent-activity/all/",
    title: lp.type === "repost" ? `Repost · ${lp.author}` : title,
    date: lp.relativeDate || "LinkedIn",
    description: snippetSource.slice(0, 180) + (snippetSource.length > 180 ? "…" : ""),
    readingTime: `${Math.max(1, Math.ceil(words / 200))} min read`,
    tags: ["linkedin", lp.type],
    category: "linkedin",
    content: lp.rawText,
  };
});

const posts: Post[] = [...(rawPosts as Post[]), ...linkedinPosts];

function formatDate(d: string) {
  if (!d) return "";
  const parsed = Date.parse(d);
  if (Number.isNaN(parsed)) return d;
  return new Date(parsed).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/** Fenced code block with language badge and copy button. */
function CodeBlock({ className, children }: { className?: string; children: React.ReactNode }) {
  const [copied, setCopied] = useState(false);
  const langMatch = /language-(\w+)/.exec(className || "");
  const lang = langMatch ? langMatch[1] : "";
  const raw = String(children).replace(/\n$/, "");

  const copy = () => {
    navigator.clipboard.writeText(raw).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      },
      () => {},
    );
  };

  return (
    <div className="news__codewrap">
      <div className="news__codebar">
        <span>{lang || "code"}</span>
        <button type="button" onClick={copy}>
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="news__pre">
        <code className={className}>{children}</code>
      </pre>
    </div>
  );
}

/** Detect if a paragraph consists of a single link or "Label: https://..." line. */
function extractStandaloneLink(children: React.ReactNode): { href: string; label?: string; prefix?: string } | null {
  const arr = React.Children.toArray(children).filter(
    (n) => !(typeof n === "string" && n.trim() === ""),
  );
  if (arr.length === 1) {
    const only = arr[0];
    if (React.isValidElement<{ href?: string; children?: React.ReactNode }>(only) && typeof only.props.href === "string" && /^https?:\/\//.test(only.props.href)) {
      const label = typeof only.props.children === "string" ? only.props.children : undefined;
      return { href: only.props.href, label };
    }
    if (typeof only === "string") {
      const m = only.trim().match(/^(.*?):\s*(https?:\/\/\S+)$/);
      if (m) return { href: m[2], label: m[1].trim(), prefix: m[1].trim() };
      if (/^https?:\/\/\S+$/.test(only.trim())) return { href: only.trim() };
    }
  }
  if (arr.length === 2 && typeof arr[0] === "string" && React.isValidElement<{ href?: string; children?: React.ReactNode }>(arr[1])) {
    const href = arr[1].props.href;
    const prefix = arr[0].trim();
    if (typeof href === "string" && /^https?:\/\//.test(href) && prefix.length <= 48 && prefix.endsWith(":")) {
      const label = typeof arr[1].props.children === "string" && arr[1].props.children !== href
        ? arr[1].props.children
        : prefix.slice(0, -1).trim();
      return { href, label, prefix: prefix.slice(0, -1).trim() };
    }
  }
  if (
    arr.length >= 2 &&
    React.isValidElement<{ href?: string; children?: React.ReactNode }>(arr[0]) &&
    typeof arr[0].props.href === "string" &&
    /^https?:\/\//.test(arr[0].props.href)
  ) {
    const label = typeof arr[0].props.children === "string" ? arr[0].props.children : undefined;
    return { href: arr[0].props.href, label };
  }
  return null;
}

function ArticleBody({ content, onOpenInternal }: { content: string; onOpenInternal: (href: string) => boolean }) {
  return (
    <div className="news__body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug]}
        components={{
          a({ href, children, ...props }) {
            if (!href) return <a {...props}>{children}</a>;
            const target = resolveOsTarget(href);
            const isExternal = /^https?:\/\//.test(href) && !target;
            return (
              <a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className="news__link"
                onClick={(e) => {
                  if (target && onOpenInternal(href)) {
                    e.preventDefault();
                  }
                }}
                {...props}
              >
                {children}
              </a>
            );
          },
          p({ children }) {
            const card = extractStandaloneLink(children);
            if (card) {
              return (
                <div className="news__linkcard-wrap">
                  <RichLinkCard href={card.href} label={card.label} />
                </div>
              );
            }
            return <p>{children}</p>;
          },
          li({ children }) {
            const card = extractStandaloneLink(children);
            if (card) {
              return (
                <li className="rlc__li">
                  <RichLinkCard href={card.href} label={card.label} />
                </li>
              );
            }
            return <li>{children}</li>;
          },
          code({ className, children, ...props }) {
            const isBlock = Boolean(className) || String(children).includes("\n");
            if (isBlock) {
              return <CodeBlock className={className}>{children}</CodeBlock>;
            }
            return <code {...props}>{children}</code>;
          },
          pre({ children }) {
            return <>{children}</>;
          },
          img({ src, alt }) {
            return (
              <figure className="news__figure">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt ?? ""} loading="lazy" />
                {alt && <figcaption>{alt}</figcaption>}
              </figure>
            );
          },
          table({ children }) {
            return (
              <div className="news__tablewrap">
                <table>{children}</table>
              </div>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

function TagChips({
  tags,
  onSelect,
  max,
}: {
  tags: string[];
  onSelect: (tag: string) => void;
  max?: number;
}) {
  if (!tags.length) return null;
  const shown = typeof max === "number" ? tags.slice(0, max) : tags;
  return (
    <div className="news__chips" role="list" aria-label="Topics">
      {shown.map((t) => (
        <span
          key={t}
          role="button"
          tabIndex={0}
          className="news__chip"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(t);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              e.stopPropagation();
              onSelect(t);
            }
          }}
        >
          #{t}
        </span>
      ))}
    </div>
  );
}

/** Native OS News/Blog reader styled after Apple News / GNOME News. */
export function BlogApp({
  initialChannel = "blog",
  initialSlug,
}: {
  initialChannel?: "all" | "blog" | "stories" | "linkedin";
  initialSlug?: string;
}) {
  const { open } = useOs();
  const [channel, setChannel] = useState<"all" | "blog" | "stories" | "linkedin">(initialChannel);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialSlug ?? null);
  const [fontScale, setFontScale] = useState(1);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialSlug) setSelectedSlug(initialSlug);
  }, [initialSlug]);

  const handleInternalLink = (href: string) => {
    const target = resolveOsTarget(href);
    if (!target) return false;
    if ((target.app === "blog" || target.app === "stories") && target.arg) {
      const found = posts.find((p) => p.slug === target.arg);
      if (found) {
        setSelectedSlug(found.slug);
        return true;
      }
    }
    open(target.app, target.arg);
    return true;
  };

  const counts = useMemo(
    () => ({
      all: posts.length,
      blog: posts.filter((p) => p.channel === "blog").length,
      stories: posts.filter((p) => p.channel === "stories").length,
      linkedin: posts.filter((p) => p.channel === "linkedin").length,
    }),
    [],
  );

  const tags = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of posts) {
      for (const t of p.tags) {
        map.set(t, (map.get(t) ?? 0) + 1);
      }
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (channel !== "all" && p.channel !== channel) return false;
      if (activeTag && !p.tags.includes(activeTag)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.content.toLowerCase().includes(q)
      );
    });
  }, [channel, activeTag, query]);

  const activePost = useMemo(
    () => (selectedSlug ? posts.find((p) => p.slug === selectedSlug) ?? null : null),
    [selectedSlug],
  );

  const nextPost = useMemo(() => {
    if (!activePost) return null;
    const idx = filtered.findIndex((p) => p.slug === activePost.slug);
    if (idx === -1) return filtered[0] ?? null;
    return filtered[(idx + 1) % filtered.length] ?? null;
  }, [activePost, filtered]);

  const jumpToTag = (tag: string) => {
    setActiveTag(tag);
    setChannel("all");
    setSelectedSlug(null);
  };

  const copyLink = () => {
    if (!activePost) return;
    const url = `${window.location.origin}${activePost.href}`;
    navigator.clipboard.writeText(url).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      },
      () => {},
    );
  };

  const lead = filtered[0] ?? null;
  const rest = filtered.slice(1);

  return (
    <div className="news">
      <aside className="news__side" aria-label="Channels and topics">
        <div className="news__brand">
          <Newspaper size={18} />
          <span>News</span>
        </div>

        <label className="news__search">
          <Search size={14} />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedSlug(null);
            }}
            placeholder="Search articles"
            aria-label="Search articles"
          />
        </label>

        <div className="news__section">
          <span className="news__label">Channels</span>
          <button
            type="button"
            aria-current={channel === "all" && !activeTag ? "true" : undefined}
            onClick={() => {
              setChannel("all");
              setActiveTag(null);
              setSelectedSlug(null);
            }}
          >
            <Sparkles size={14} />
            <span>Top Stories</span>
            <small>{counts.all}</small>
          </button>
          <button
            type="button"
            aria-current={channel === "blog" && !activeTag ? "true" : undefined}
            onClick={() => {
              setChannel("blog");
              setActiveTag(null);
              setSelectedSlug(null);
            }}
          >
            <Newspaper size={14} />
            <span>Blog</span>
            <small>{counts.blog}</small>
          </button>
          <button
            type="button"
            aria-current={channel === "stories" && !activeTag ? "true" : undefined}
            onClick={() => {
              setChannel("stories");
              setActiveTag(null);
              setSelectedSlug(null);
            }}
          >
            <BookOpen size={14} />
            <span>Stories</span>
            <small>{counts.stories}</small>
          </button>
          <button
            type="button"
            aria-current={channel === "linkedin" && !activeTag ? "true" : undefined}
            onClick={() => {
              setChannel("linkedin");
              setActiveTag(null);
              setSelectedSlug(null);
            }}
          >
            <Sparkles size={14} />
            <span>LinkedIn</span>
            <small>{counts.linkedin}</small>
          </button>
        </div>

        {tags.length > 0 && (
          <div className="news__section news__section--scroll">
            <span className="news__label">Topics</span>
            {tags.map(([tag, count]) => (
              <button
                key={tag}
                type="button"
                aria-current={activeTag === tag ? "true" : undefined}
                onClick={() => {
                  setActiveTag(activeTag === tag ? null : tag);
                  setChannel("all");
                  setSelectedSlug(null);
                }}
              >
                <span className="news__hash">#</span>
                <span>{tag}</span>
                <small>{count}</small>
              </button>
            ))}
          </div>
        )}
      </aside>

      <main className="news__main">
        {activePost ? (
          <div className="news__reader">
            <div className="news__toolbar">
              <button type="button" className="btn btn--quiet" onClick={() => setSelectedSlug(null)}>
                <ArrowLeft size={15} /> Back
              </button>
              <span className="news__spacer" />
              <div className="news__font" role="group" aria-label="Text size">
                <button
                  type="button"
                  title="Smaller text"
                  onClick={() => setFontScale((s) => Math.max(0.85, Number((s - 0.1).toFixed(2))))}
                >
                  A-
                </button>
                <button
                  type="button"
                  title="Larger text"
                  onClick={() => setFontScale((s) => Math.min(1.4, Number((s + 0.1).toFixed(2))))}
                >
                  A+
                </button>
              </div>
              <button type="button" className="btn btn--quiet" onClick={copyLink}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy link"}
              </button>
            </div>

            <article className="news__article" style={{ fontSize: `${fontScale}em` }}>
              <header>
                <div className="news__eyebrow">
                  <span className="news__pill">{activePost.channel}</span>
                  <span>{formatDate(activePost.date)}</span>
                  <span>·</span>
                  <span className="news__time">
                    <Clock size={12} /> {activePost.readingTime}
                  </span>
                </div>
                <h1>{activePost.title}</h1>
                <p className="news__standfirst">{activePost.description}</p>
                <TagChips tags={activePost.tags} onSelect={jumpToTag} />
              </header>

              {activePost.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="news__heroimg" src={activePost.image} alt="" />
              )}

              <ArticleBody content={activePost.content} onOpenInternal={handleInternalLink} />

              {nextPost && nextPost.slug !== activePost.slug && (
                <footer className="news__next">
                  <span>Up next</span>
                  <button type="button" onClick={() => setSelectedSlug(nextPost.slug)}>
                    <strong>{nextPost.title}</strong>
                    <small>{nextPost.readingTime}</small>
                  </button>
                </footer>
              )}
            </article>
          </div>
        ) : (
          <div className="news__feed">
            <header className="news__head">
              <h2>
                {activeTag
                  ? `#${activeTag}`
                  : channel === "all"
                    ? "Top Stories"
                    : channel === "blog"
                      ? "Blog"
                      : channel === "stories"
                        ? "Stories"
                        : "LinkedIn Posts"}
              </h2>
              <span>
                {filtered.length} article{filtered.length === 1 ? "" : "s"}
              </span>
            </header>

            {filtered.length === 0 ? (
              <div className="news__empty">
                <p>No articles match your filter.</p>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setQuery("");
                    setActiveTag(null);
                    setChannel("all");
                  }}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <>
                {lead && (
                  <div
                    role="button"
                    tabIndex={0}
                    className="news__lead"
                    onClick={() => setSelectedSlug(lead.slug)}
                    onKeyDown={(e) => e.key === "Enter" && setSelectedSlug(lead.slug)}
                  >
                    <div className="news__eyebrow">
                      <span className="news__pill">{lead.channel}</span>
                      <span>{formatDate(lead.date)}</span>
                      <span>·</span>
                      <span>{lead.readingTime}</span>
                    </div>
                    <h3>{lead.title}</h3>
                    <p>{lead.description}</p>
                    <div className="news__leadfoot">
                      <span>Read story →</span>
                      <TagChips tags={lead.tags} onSelect={jumpToTag} max={4} />
                    </div>
                  </div>
                )}

                {rest.length > 0 && (
                  <div className="news__grid">
                    {rest.map((p) => (
                      <div
                        key={p.slug}
                        role="button"
                        tabIndex={0}
                        className="news__card"
                        onClick={() => setSelectedSlug(p.slug)}
                        onKeyDown={(e) => e.key === "Enter" && setSelectedSlug(p.slug)}
                      >
                        <div className="news__eyebrow">
                          <span className="news__pill">{p.channel}</span>
                          <span>{formatDate(p.date)}</span>
                        </div>
                        <h4>{p.title}</h4>
                        <p>{p.description}</p>
                        <footer>
                          <span>{p.readingTime}</span>
                          <TagChips tags={p.tags} onSelect={jumpToTag} max={3} />
                        </footer>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
