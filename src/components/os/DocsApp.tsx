"use client";

import {
  ArrowUpRight,
  BookMarked,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Columns2,
  Copy,
  Download,
  Eye,
  FileCode2,
  Folder,
  FolderOpen,
  Home,
  Link2,
  Search,
  Sparkles,
  WrapText,
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import rawDocs from "@/data/docs-pages.json";
import rawPreviews from "@/data/link-previews.json";
import { buildOsPath, resolveOsTarget } from "@/lib/osLinks";
import { useOs } from "./context";
import { RichLinkCard } from "./RichLinkCard";

type DocPage = {
  relPath: string;
  folder: string;
  fileName: string;
  slugPath: string;
  href: string;
  title: string;
  description: string;
  raw: string;
  content: string;
};

type Mode = "preview" | "source" | "split";

const docs = rawDocs as DocPage[];
const preloadedLinkCount = Object.values(rawPreviews as Record<string, { preloaded?: boolean }>).filter(
  (v) => v?.preloaded,
).length;

const FOLDER_LABELS: Record<string, string> = {
  root: "Getting Started",
  "spring-pdf-tools": "Spring PDF Tools",
  "spring-lock": "Spring Lock",
  "hsag-ingeniousity": "HSAG Ingeniousity",
  tips: "Tips & Guides",
};

const FOLDER_BLURBS: Record<string, string> = {
  root: "Start here for an overview of Sugeeth's documentation and tools.",
  "spring-pdf-tools": "Offline, on-device PDF splitting, merging, PNG conversion, and naming scheme.",
  "spring-lock": "Proof-of-concept iOS app lock shortcut with CryptoKit encryption & 2FA.",
  "hsag-ingeniousity": "Archive documentation for HSAG Ingeniousity software and shortcuts.",
  tips: "Shortcuts tips, Python sorting scripts, Windows 11 setup, winget codes & speaking notes.",
};

function CodeBlock({ className, children }: { className?: string; children: React.ReactNode }) {
  const [copied, setCopied] = useState(false);
  const langMatch = /language-(\w+)/.exec(className || "");
  const lang = langMatch ? langMatch[1] : "";
  const text = String(children).replace(/\n$/, "");

  const copy = () => {
    navigator.clipboard.writeText(text).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1500);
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

/** Detect standalone link paragraphs/list items, including trailing short notes like "(archival)". */
function extractRichLink(children: React.ReactNode): { href: string; label?: string; note?: React.ReactNode } | null {
  const arr = React.Children.toArray(children).filter(
    (n) => !(typeof n === "string" && n.trim() === ""),
  );
  if (arr.length === 1) {
    const only = arr[0];
    if (
      React.isValidElement<{ href?: string; children?: React.ReactNode }>(only) &&
      typeof only.props.href === "string" &&
      /^https?:\/\//.test(only.props.href)
    ) {
      const label = typeof only.props.children === "string" ? only.props.children : undefined;
      return { href: only.props.href, label };
    }
    if (typeof only === "string") {
      const m = only.trim().match(/^(.*?):\s*(https?:\/\/\S+)$/);
      if (m) return { href: m[2], label: m[1].trim() };
      if (/^https?:\/\/\S+$/.test(only.trim())) return { href: only.trim() };
    }
  }
  if (
    arr.length === 2 &&
    typeof arr[0] === "string" &&
    React.isValidElement<{ href?: string; children?: React.ReactNode }>(arr[1])
  ) {
    const href = arr[1].props.href;
    const prefix = arr[0].trim();
    if (typeof href === "string" && /^https?:\/\//.test(href) && prefix.length <= 56 && prefix.endsWith(":")) {
      const label =
        typeof arr[1].props.children === "string" && arr[1].props.children !== href
          ? arr[1].props.children
          : prefix.slice(0, -1).trim();
      return { href, label };
    }
  }
  // Link followed by a short trailing note (e.g. "*(archival — may not load)*")
  if (
    arr.length >= 2 &&
    React.isValidElement<{ href?: string; children?: React.ReactNode }>(arr[0]) &&
    typeof arr[0].props.href === "string" &&
    /^https?:\/\//.test(arr[0].props.href)
  ) {
    const label = typeof arr[0].props.children === "string" ? arr[0].props.children : undefined;
    return { href: arr[0].props.href, label, note: arr.slice(1) };
  }
  return null;
}

function RenderedDoc({
  content,
  fontScale,
  onOpenInternal,
}: {
  content: string;
  fontScale: number;
  onOpenInternal: (href: string) => boolean;
}) {
  return (
    <article className="kw__doc news__body" style={{ fontSize: `${fontScale}em` }}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug]}
        components={{
          a({ href, children, ...props }) {
            const target = href ? resolveOsTarget(href) : null;
            const isExt = Boolean(href && /^https?:\/\//.test(href) && !target);
            return (
              <a
                href={href}
                target={isExt ? "_blank" : undefined}
                rel={isExt ? "noreferrer" : undefined}
                className="news__link"
                onClick={(e) => {
                  if (href && target && onOpenInternal(href)) {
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
            const card = extractRichLink(children);
            if (card) {
              return (
                <div className="news__linkcard-wrap">
                  <RichLinkCard href={card.href} label={card.label} />
                  {card.note && <div className="rlc__note">{card.note}</div>}
                </div>
              );
            }
            return <p>{children}</p>;
          },
          li({ children }) {
            const card = extractRichLink(children);
            if (card) {
              return (
                <li className="rlc__li">
                  <RichLinkCard href={card.href} label={card.label} />
                  {card.note && <div className="rlc__note">{card.note}</div>}
                </li>
              );
            }
            return <li>{children}</li>;
          },
          code({ className, children, ...props }) {
            if (className || String(children).includes("\n")) {
              return <CodeBlock className={className}>{children}</CodeBlock>;
            }
            return <code {...props}>{children}</code>;
          },
          pre({ children }) {
            return <>{children}</>;
          },
          table({ children }) {
            return (
              <div className="news__tablewrap">
                <table>{children}</table>
              </div>
            );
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
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}

function SourcePane({ text, wrap, fontScale }: { text: string; wrap: boolean; fontScale: number }) {
  const lines = useMemo(() => text.split("\n"), [text]);
  return (
    <div className={`kw__source${wrap ? " kw__source--wrap" : ""}`} style={{ fontSize: `${fontScale * 0.88}em` }}>
      <div className="kw__gutter" aria-hidden="true">
        {lines.map((_, i) => (
          <span key={i}>{i + 1}</span>
        ))}
      </div>
      <pre className="kw__code">
        {lines.map((line, i) => {
          let cls = "";
          if (line.startsWith("#")) cls = "kw__tok-h";
          else if (line.trim().startsWith(">")) cls = "kw__tok-q";
          else if (line.trim().startsWith("```")) cls = "kw__tok-f";
          else if (/^\s*[-*]\s/.test(line)) cls = "kw__tok-l";
          return (
            <div key={i} className={cls || undefined}>
              {line || " "}
            </div>
          );
        })}
      </pre>
    </div>
  );
}

function findDocByArg(arg?: string): string | null {
  if (!arg) return null;
  const clean = arg.replace(/^\/+|\/+$/g, "").replace(/\.md$/i, "");
  const exact = docs.find(
    (d) =>
      d.slugPath === clean ||
      d.relPath.replace(/\.md$/i, "") === clean ||
      d.relPath.replace(/\/index\.md$/i, "") === clean,
  );
  return exact?.relPath ?? null;
}

/** Modern KWrite / Kate-inspired Markdown Docs viewer with landing page & preloaded link previews. */
export function DocsApp({ initialPath }: { initialPath?: string }) {
  const { open } = useOs();
  const [selected, setSelected] = useState<string | null>(() => findDocByArg(initialPath));
  const [mode, setMode] = useState<Mode>("preview");
  const [query, setQuery] = useState("");
  const [wrap, setWrap] = useState(true);
  const [fontScale, setFontScale] = useState(1);
  const [copied, setCopied] = useState(false);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const match = findDocByArg(initialPath);
    if (match) setSelected(match);
  }, [initialPath]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const doc = selected ? docs.find((d) => d.relPath === selected) : null;
    const nextPath = buildOsPath("docs", doc?.slugPath);
    if (window.location.pathname !== nextPath) {
      window.history.replaceState(null, "", nextPath);
    }
  }, [selected]);

  const handleInternalLink = (href: string) => {
    const target = resolveOsTarget(href);
    if (!target) return false;
    if (target.app === "docs") {
      const match = findDocByArg(target.arg);
      if (match) {
        setSelected(match);
        return true;
      }
      setSelected(null);
      return true;
    }
    open(target.app, target.arg);
    return true;
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return docs;
    return docs.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.relPath.toLowerCase().includes(q) ||
        d.content.toLowerCase().includes(q),
    );
  }, [query]);

  const grouped = useMemo(() => {
    const map = new Map<string, DocPage[]>();
    for (const d of filtered) {
      const list = map.get(d.folder) ?? [];
      list.push(d);
      map.set(d.folder, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const allCollections = useMemo(() => {
    const map = new Map<string, DocPage[]>();
    for (const d of docs) {
      const list = map.get(d.folder) ?? [];
      list.push(d);
      map.set(d.folder, list);
    }
    return Array.from(map.entries());
  }, []);

  const active = useMemo(
    () => (selected ? docs.find((d) => d.relPath === selected) ?? null : null),
    [selected],
  );

  const lineCount = active ? active.raw.split("\n").length : 0;
  const wordCount = active ? active.content.trim().split(/\s+/).filter(Boolean).length : 0;

  const copyMd = () => {
    if (!active) return;
    navigator.clipboard.writeText(active.raw).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      },
      () => {},
    );
  };

  const downloadMd = () => {
    if (!active) return;
    const url = URL.createObjectURL(new Blob([active.raw], { type: "text/markdown" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = active.fileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleFolder = (folder: string) => {
    setCollapsed((prev) => ({ ...prev, [folder]: !prev[folder] }));
  };

  const quickStart = docs.find((d) => d.relPath === "quick-start-guide.md") ?? docs[0];

  return (
    <div className="kw">
      <aside className="kw__side" aria-label="Documents tree">
        <button type="button" className="kw__brand kw__brandbtn" onClick={() => setSelected(null)}>
          <FileCode2 size={17} />
          <span>KWrite Docs</span>
        </button>

        <label className="kw__search">
          <Search size={13} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter documents…"
            aria-label="Filter documents"
          />
        </label>

        <button
          type="button"
          className="kw__file"
          aria-current={selected === null ? "true" : undefined}
          onClick={() => setSelected(null)}
        >
          <Home size={13} />
          <span>Overview</span>
        </button>

        <div className="kw__tree">
          {grouped.map(([folder, items]) => {
            const isClosed = Boolean(collapsed[folder]) && !query.trim();
            return (
              <div key={folder} className="kw__folder">
                <button type="button" className="kw__folderbtn" onClick={() => toggleFolder(folder)}>
                  {isClosed ? <ChevronRight size={13} /> : <ChevronDown size={13} />}
                  {isClosed ? <Folder size={13} /> : <FolderOpen size={13} />}
                  <span>{FOLDER_LABELS[folder] ?? folder}</span>
                  <small>{items.length}</small>
                </button>
                {!isClosed && (
                  <div className="kw__files">
                    {items.map((d) => (
                      <button
                        key={d.relPath}
                        type="button"
                        className="kw__file"
                        aria-current={active?.relPath === d.relPath ? "true" : undefined}
                        onClick={() => setSelected(d.relPath)}
                        title={d.relPath}
                      >
                        <FileCode2 size={13} />
                        <span>{d.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          {grouped.length === 0 && <p className="kw__empty">No matching documents.</p>}
        </div>
      </aside>

      <div className="kw__main">
        <header className="kw__bar">
          <div className="kw__crumb" title={active?.relPath ?? "docs"}>
            <button type="button" className="kw__crumb-home" onClick={() => setSelected(null)}>
              docs
            </button>
            {active ? (
              active.relPath.split("/").map((seg, i, arr) => (
                <span key={i}>
                  <i>/</i>
                  <b className={i === arr.length - 1 ? "kw__crumb-active" : undefined}>{seg}</b>
                </span>
              ))
            ) : (
              <span>
                <i>/</i>
                <b className="kw__crumb-active">overview</b>
              </span>
            )}
          </div>

          {active && (
            <>
              <div className="kw__modes" role="group" aria-label="View mode">
                <button type="button" aria-pressed={mode === "preview"} onClick={() => setMode("preview")} title="Preview">
                  <Eye size={13} /> Preview
                </button>
                <button type="button" aria-pressed={mode === "split"} onClick={() => setMode("split")} title="Split view">
                  <Columns2 size={13} /> Split
                </button>
                <button type="button" aria-pressed={mode === "source"} onClick={() => setMode("source")} title="Markdown source">
                  <Code2 size={13} /> Source
                </button>
              </div>

              <div className="kw__actions">
                {mode !== "preview" && (
                  <button
                    type="button"
                    className="kw__iconbtn"
                    aria-pressed={wrap}
                    onClick={() => setWrap((w) => !w)}
                    title="Toggle word wrap"
                  >
                    <WrapText size={14} />
                  </button>
                )}
                <div className="news__font" role="group" aria-label="Text size">
                  <button type="button" title="Smaller text" onClick={() => setFontScale((s) => Math.max(0.85, Number((s - 0.1).toFixed(2))))}>
                    A-
                  </button>
                  <button type="button" title="Larger text" onClick={() => setFontScale((s) => Math.min(1.35, Number((s + 0.1).toFixed(2))))}>
                    A+
                  </button>
                </div>
                <button type="button" className="kw__iconbtn" onClick={copyMd} title="Copy Markdown">
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
                <button type="button" className="kw__iconbtn" onClick={downloadMd} title="Download .md">
                  <Download size={14} />
                </button>
              </div>
            </>
          )}
        </header>

        {!active ? (
          <div className="kw__landing">
            <section className="kw__hero">
              <div className="kw__hero-badge">
                <Sparkles size={13} />
                <span>Markdown Workspace</span>
              </div>
              <h1>KWrite Docs</h1>
              <p>
                Browse Sugeeth&apos;s technical guides, Apple Shortcuts documentation, scripts, and notes with rendered
                preview, split-pane source view, and preloaded rich link cards.
              </p>
              <div className="kw__hero-stats">
                <span><BookMarked size={14} /> {docs.length} documents</span>
                <span><FolderOpen size={14} /> {allCollections.length} collections</span>
                <span><Link2 size={14} /> {preloadedLinkCount} preloaded link cards</span>
              </div>
              {quickStart && (
                <button type="button" className="kw__cta" onClick={() => setSelected(quickStart.relPath)}>
                  Open Quick Start Guide →
                </button>
              )}
            </section>

            <section className="kw__sec">
              <h2>Collections</h2>
              <div className="kw__collections">
                {allCollections.map(([folder, items]) => (
                  <button
                    key={folder}
                    type="button"
                    className="kw__colcard"
                    onClick={() => {
                      const entry = items.find((d) => d.fileName === "index.md") ?? items[0];
                      if (entry) setSelected(entry.relPath);
                    }}
                  >
                    <div className="kw__colcard-top">
                      <FolderOpen size={18} />
                      <small>{items.length} doc{items.length === 1 ? "" : "s"}</small>
                    </div>
                    <h3>{FOLDER_LABELS[folder] ?? folder}</h3>
                    <p>{FOLDER_BLURBS[folder] ?? "Documentation collection."}</p>
                  </button>
                ))}
              </div>
            </section>

            <section className="kw__sec">
              <h2>All Documents</h2>
              <div className="kw__indexgrid">
                {filtered.map((d) => (
                  <button key={d.relPath} type="button" className="kw__idxcard" onClick={() => setSelected(d.relPath)}>
                    <FileCode2 size={15} />
                    <div>
                      <strong>{d.title}</strong>
                      <small>{d.relPath}</small>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className={`kw__workspace kw__workspace--${mode}`}>
            {mode === "preview" && (
              <div className="kw__pane">
                <div className="kw__dochead">
                  <h1>{active.title}</h1>
                  {active.description && <p>{active.description}</p>}
                </div>
                <RenderedDoc content={active.content} fontScale={fontScale} onOpenInternal={handleInternalLink} />
              </div>
            )}

            {mode === "source" && (
              <div className="kw__pane kw__pane--code">
                <SourcePane text={active.raw} wrap={wrap} fontScale={fontScale} />
              </div>
            )}

            {mode === "split" && (
              <>
                <div className="kw__pane kw__pane--code kw__split-left">
                  <SourcePane text={active.raw} wrap={wrap} fontScale={fontScale} />
                </div>
                <div className="kw__pane kw__split-right">
                  <div className="kw__dochead">
                    <h1>{active.title}</h1>
                    {active.description && <p>{active.description}</p>}
                  </div>
                  <RenderedDoc content={active.content} fontScale={fontScale} onOpenInternal={handleInternalLink} />
                </div>
              </>
            )}
          </div>
        )}

        <footer className="kw__status">
          {active ? (
            <>
              <span>{lineCount} lines</span>
              <span>{wordCount} words</span>
            </>
          ) : (
            <span>{docs.length} documents · {allCollections.length} collections</span>
          )}
          <span className="kw__spacer" />
          <span>Markdown</span>
          <span>UTF-8</span>
          <span>{active ? "Read-only" : "Overview"}</span>
        </footer>
      </div>
    </div>
  );
}
