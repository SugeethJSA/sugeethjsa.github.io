"use client";

import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Newspaper,
  Repeat2,
  RotateCcw,
  Search,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import rawPosts from "@/data/blog-posts.json";
import linkedinData from "@/data/linkedin.json";
import { buildOsPath, resolveOsTarget } from "@/lib/osLinks";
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
  images?: string[];
  mentions?: { name: string; url: string }[];
  links?: { label: string; url: string }[];
  impressions?: string;
  repostOf?: { name: string; url: string; headline?: string; date?: string };
  content: string;
};

const linkedinPosts: Post[] = (linkedinData.posts as any[]).map((lp) => {
  const cleanText: string = lp.text || lp.rawText || "";
  const title: string = lp.title || (lp.type === "repost" ? `Repost · ${lp.author}` : cleanText.slice(0, 78));
  const firstPara = cleanText.split("\n").find((l: string) => l.trim().length > 25 && !l.trim().startsWith("#")) ?? cleanText;
  const words = cleanText.trim().split(/\s+/).filter(Boolean).length;
  const imgs: string[] = Array.isArray(lp.images) ? lp.images : [];
  const hashtags: string[] = Array.isArray(lp.hashtags) ? lp.hashtags : [];
  return {
    slug: `linkedin-${lp.index}`,
    channel: "linkedin",
    href: "https://www.linkedin.com/in/sugeethjsa/recent-activity/all/",
    title,
    date: lp.relativeDate || "LinkedIn",
    description: firstPara.slice(0, 180) + (firstPara.length > 180 ? "…" : ""),
    readingTime: `${Math.max(1, Math.ceil(words / 200))} min read`,
    tags: ["linkedin", lp.type, ...hashtags],
    category: "linkedin",
    image: imgs[0],
    images: imgs,
    mentions: Array.isArray(lp.mentions) ? lp.mentions : [],
    links: Array.isArray(lp.links) ? lp.links : [],
    impressions: lp.impressions,
    repostOf: lp.repostOf,
    content: cleanText,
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
          a({ href, children, node: _node, ...props }) {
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
          p({ children, node }) {
            const card = extractStandaloneLink(children);
            if (card) {
              return (
                <div className="news__linkcard-wrap">
                  <RichLinkCard href={card.href} label={card.label} />
                </div>
              );
            }
            const hasImg = Array.isArray(node?.children) && node.children.some((c) => "tagName" in c && c.tagName === "img");
            if (hasImg) {
              return <div className="news__imgblock">{children}</div>;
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
          code({ className, children, node: _node, ...props }) {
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

/** Separate floating Preview-style window for zoomed image inspection with natural drag-to-pan. */
function ImageLightbox({
  images,
  index,
  title,
  onIndex,
  onClose,
}: {
  images: string[];
  index: number;
  title: string;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const src = images[index];

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [index]);

  const setZoomClamped = (next: number) => {
    const z = Math.max(0.5, Math.min(4, +next.toFixed(2)));
    setZoom(z);
    if (z <= 1) setPan({ x: 0, y: 0 });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && images.length > 1) onIndex((index + 1) % images.length);
      else if (e.key === "ArrowLeft" && images.length > 1) onIndex((index - 1 + images.length) % images.length);
      else if (e.key === "+" || e.key === "=") setZoomClamped(zoom + 0.35);
      else if (e.key === "-") setZoomClamped(zoom - 0.35);
      else if (e.key === "0") setZoomClamped(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length, index, zoom, onClose, onIndex]);

  return (
    <div
      className="pv-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Image preview: ${title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="pv-window">
        <header className="pv-window__bar">
          <div className="pv-window__title">
            <strong>{title}</strong>
            {images.length > 1 && <span>{index + 1} of {images.length}</span>}
          </div>
          <div className="pv-window__ctls">
            <button type="button" aria-label="Zoom out" title="Zoom out (-)" onClick={() => setZoomClamped(zoom - 0.35)}>
              <ZoomOut size={15} />
            </button>
            <input
              type="range"
              aria-label="Zoom level"
              min={50}
              max={400}
              step={10}
              value={Math.round(zoom * 100)}
              onChange={(e) => setZoomClamped(Number(e.target.value) / 100)}
            />
            <span className="pv-window__pct">{Math.round(zoom * 100)}%</span>
            <button type="button" aria-label="Zoom in" title="Zoom in (+)" onClick={() => setZoomClamped(zoom + 0.35)}>
              <ZoomIn size={15} />
            </button>
            <button type="button" aria-label="Fit to window" title="Fit (0)" onClick={() => setZoomClamped(1)}>
              <RotateCcw size={14} />
            </button>
            <button type="button" className="pv-window__close" aria-label="Close preview" title="Close (Esc)" onClick={onClose}>
              <X size={16} />
            </button>
          </div>
        </header>

        <div
          className="pv-window__stage"
          data-zoomed={zoom > 1 || undefined}
          onWheel={(e) => {
            e.preventDefault();
            setZoomClamped(zoom + (e.deltaY < 0 ? 0.2 : -0.2));
          }}
          onPointerDown={(e) => {
            if (zoom <= 1 || e.button !== 0 || (e.target as HTMLElement).closest("button")) return;
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            setDragging({ x: e.clientX, y: e.clientY, ox: pan.x, oy: pan.y });
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            setPan({ x: dragging.ox + (e.clientX - dragging.x), y: dragging.oy + (e.clientY - dragging.y) });
          }}
          onPointerUp={() => setDragging(null)}
          onPointerCancel={() => setDragging(null)}
        >
          {images.length > 1 && (
            <button
              type="button"
              className="pv-window__nav pv-window__nav--prev"
              aria-label="Previous image"
              onClick={() => onIndex((index - 1 + images.length) % images.length)}
            >
              <ChevronLeft size={22} />
            </button>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={`${title} image ${index + 1}`}
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transition: dragging ? "none" : "transform 160ms ease",
              cursor: zoom > 1 ? (dragging ? "grabbing" : "grab") : "zoom-in",
            }}
            onDoubleClick={() => setZoomClamped(zoom > 1 ? 1 : 2)}
            draggable={false}
          />
          {images.length > 1 && (
            <button
              type="button"
              className="pv-window__nav pv-window__nav--next"
              aria-label="Next image"
              onClick={() => onIndex((index + 1) % images.length)}
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        {images.length > 1 && (
          <div className="pv-window__strip" aria-label="Thumbnails">
            {images.map((u, i) => (
              <button
                key={u}
                type="button"
                aria-current={i === index ? "true" : undefined}
                onClick={() => onIndex(i)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={u} alt={`Thumbnail ${i + 1}`} draggable={false} />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/** Interactive inline image gallery for multi-image posts. */
function PostGallery({
  images,
  title,
  onOpenPreview,
}: {
  images: string[];
  title: string;
  onOpenPreview: (index: number) => void;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
  }, [images]);

  if (!images.length) return null;
  if (images.length === 1) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className="news__heroimg wa-zoomable"
        src={images[0]}
        alt=""
        onClick={() => onOpenPreview(0)}
      />
    );
  }

  return (
    <figure className="post-gallery" aria-label={`Image gallery for ${title}`}>
      <div className="post-gallery__stage">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[active]}
          alt={`${title} image ${active + 1} of ${images.length}`}
          className="wa-zoomable"
          onClick={() => onOpenPreview(active)}
          draggable={false}
        />
        <button
          type="button"
          className="post-gallery__nav post-gallery__nav--prev"
          aria-label="Previous photo"
          onClick={() => setActive((a) => (a - 1 + images.length) % images.length)}
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className="post-gallery__nav post-gallery__nav--next"
          aria-label="Next photo"
          onClick={() => setActive((a) => (a + 1) % images.length)}
        >
          <ChevronRight size={20} />
        </button>
        <span className="post-gallery__count">
          {active + 1} / {images.length}
        </span>
      </div>
      <div className="post-gallery__thumbs" role="tablist" aria-label="Select photo">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`Photo ${i + 1}`} loading="lazy" draggable={false} />
          </button>
        ))}
      </div>
    </figure>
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
  const parsedChannel: "all" | "blog" | "stories" | "linkedin" =
    initialSlug === "channel:linkedin" || initialSlug?.startsWith("linkedin-")
      ? "linkedin"
      : initialSlug === "channel:stories"
        ? "stories"
        : initialSlug === "channel:blog"
          ? "blog"
          : initialChannel;
  const parsedSlug = initialSlug && !initialSlug.startsWith("channel:") ? initialSlug : null;

  const mainRef = useRef<HTMLElement>(null);
  const [channel, setChannel] = useState<"all" | "blog" | "stories" | "linkedin">(parsedChannel);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(parsedSlug);
  const [fontScale, setFontScale] = useState(1);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!initialSlug) return;
    if (initialSlug === "channel:linkedin") {
      setChannel("linkedin");
      setSelectedSlug(null);
    } else if (initialSlug === "channel:stories") {
      setChannel("stories");
      setSelectedSlug(null);
    } else if (initialSlug === "channel:blog") {
      setChannel("blog");
      setSelectedSlug(null);
    } else {
      if (initialSlug.startsWith("linkedin-")) setChannel("linkedin");
      setSelectedSlug(initialSlug);
    }
  }, [initialSlug]);

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [selectedSlug, channel, activeTag]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const nextArg = selectedSlug
      ? selectedSlug
      : channel === "linkedin"
        ? "channel:linkedin"
        : channel === "stories"
          ? "channel:stories"
          : "channel:blog";
    const nextPath = buildOsPath("blog", nextArg);
    if (window.location.pathname !== nextPath) {
      window.history.replaceState(null, "", nextPath);
    }
  }, [selectedSlug, channel]);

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

      <main className="news__main" ref={mainRef}>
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
                  {activePost.impressions && (
                    <>
                      <span>·</span>
                      <span>{activePost.impressions} impressions</span>
                    </>
                  )}
                </div>
                <h1>{activePost.title}</h1>
                <p className="news__standfirst">{activePost.description}</p>
                <TagChips tags={activePost.tags} onSelect={jumpToTag} />
              </header>

              {activePost.repostOf ? (
                <div className="li-repost">
                  <div className="li-repost__badge">
                    <Repeat2 size={14} /> Reposted from{" "}
                    <a href={activePost.repostOf.url} target="_blank" rel="noreferrer" className="link">
                      {activePost.repostOf.name}
                    </a>
                  </div>
                  <div className="li-repost__head">
                    <div className="li-repost__avatar" aria-hidden="true">
                      {activePost.repostOf.name.trim().charAt(0).toUpperCase()}
                    </div>
                    <div className="li-repost__meta">
                      <a href={activePost.repostOf.url} target="_blank" rel="noreferrer">
                        {activePost.repostOf.name} <ArrowUpRight size={13} />
                      </a>
                      {activePost.repostOf.headline && <p>{activePost.repostOf.headline}</p>}
                      {activePost.repostOf.date && <p>{activePost.repostOf.date} · LinkedIn</p>}
                    </div>
                  </div>
                  <PostGallery
                    images={activePost.images?.length ? activePost.images : activePost.image ? [activePost.image] : []}
                    title={activePost.title}
                    onOpenPreview={(idx) =>
                      open(
                        "preview",
                        JSON.stringify({
                          images: activePost.images?.length ? activePost.images : [activePost.image!],
                          index: idx,
                          title: activePost.title,
                        }),
                      )
                    }
                  />
                  <ArticleBody content={activePost.content} onOpenInternal={handleInternalLink} />
                </div>
              ) : (
                <>
                  <PostGallery
                    images={activePost.images?.length ? activePost.images : activePost.image ? [activePost.image] : []}
                    title={activePost.title}
                    onOpenPreview={(idx) =>
                      open(
                        "preview",
                        JSON.stringify({
                          images: activePost.images?.length ? activePost.images : [activePost.image!],
                          index: idx,
                          title: activePost.title,
                        }),
                      )
                    }
                  />
                  <ArticleBody content={activePost.content} onOpenInternal={handleInternalLink} />
                </>
              )}

              {activePost.links && activePost.links.length > 0 && (
                <section style={{ marginTop: 22, paddingTop: 14, borderTop: "1px solid var(--edge)" }}>
                  <h4 style={{ margin: "0 0 8px", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--text-2)" }}>
                    Links
                  </h4>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {activePost.links.map((lnk) => (
                      <a
                        key={lnk.url}
                        href={lnk.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn"
                        style={{ fontSize: 12.5, padding: "5px 10px" }}
                      >
                        {lnk.label} <ArrowUpRight size={12} />
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {activePost.mentions && activePost.mentions.length > 0 && (
                <section style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid var(--edge)" }}>
                  <h4 style={{ margin: "0 0 8px", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--text-2)" }}>
                    Mentioned
                  </h4>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {activePost.mentions.map((m) => (
                      <a
                        key={m.url}
                        href={m.url}
                        target="_blank"
                        rel="noreferrer"
                        className="news__chip"
                        style={{ textDecoration: "none" }}
                      >
                        @{m.name}
                      </a>
                    ))}
                  </div>
                </section>
              )}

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
