"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Brain, Building2, Calendar, Files, Folder, House, Layers, LayoutGrid, List, Play, Search, SquareTerminal, Star, Trash2, Users, X, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { initiativeKinds, initiatives, type Initiative, type InitiativeKind } from "@/data/initiatives";
import { projectCategories, projects, type Project, type ProjectCategory } from "@/data/portfolio";
import { useOs } from "./context";
import { AppIcon } from "./icons";

const title = (p: Project) => p.title.split(" – ")[0];
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase();

const HOME = "Projects";
/** The symbol pressed into each category's folder. */
const EMBLEM: Record<ProjectCategory, LucideIcon> = {
  "Development": SquareTerminal,
  "AI & Research": Brain,
  "Design": Layers,
  "Initiatives": Star,
};
const LIBRARY: [string, LucideIcon, Project[]][] = [
  [HOME, House, projects.filter((p) => p.featured)],
  ["Featured", Star, projects.filter((p) => p.featured)],
  ["Live demos", Play, projects.filter((p) => p.demo)],
  ["All projects", Files, projects],
];
const inFolder = (name: string) => LIBRARY.find(([n]) => n === name)?.[2] ?? projects.filter((p) => p.category === name);

/** The icon of the file type a project is mostly written in. */
const FILE_TYPES: [string, string][] = [["Kotlin", "android"], ["Go", "go"], ["TypeScript", "typescript"], ["Python", "python"], ["React", "javascript"]];
const fileType = (p: Project) => FILE_TYPES.find(([tech]) => p.technologies.includes(tech))?.[1] ?? "script";

/** A place in the window's history: a folder's name, or "/" and a project id. */
type Place = string;
const placeOfArg = (arg?: string): Place => {
  if (!arg) return HOME;
  if (arg.toLowerCase() === "initiatives") return "Initiatives";
  if (arg.startsWith("init:")) return arg;
  if (arg.startsWith("folder:")) return arg.slice(7);
  return `/${arg}`;
};
const argOfPlace = (place: Place): string => {
  if (place === HOME) return "";
  if (place === "Initiatives") return "initiatives";
  if (place.startsWith("init:")) return place;
  if (place.startsWith("/")) return place.slice(1);
  return "";
};
const idOf = (place: Place) => (place.startsWith("/") ? place.slice(1) : "");

const KIND_ICON: Record<InitiativeKind, LucideIcon> = {
  organisation: Building2,
  community: Users,
  event: Calendar,
};

/** Breeze-style colored folder SVG for Initiatives (Organisation / Community / Event). */
function ColoredFolderIcon({ color, kind }: { color: string; kind: InitiativeKind }) {
  const Icon = KIND_ICON[kind];
  return (
    <span className="fm__icon" style={{ position: "relative", display: "grid", placeItems: "center" }}>
      <svg width="86" height="72" viewBox="0 0 86 72" fill="none" aria-hidden="true" style={{ filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.22))" }}>
        <path d="M4 12a6 6 0 0 1 6-6h22l7 8h37a6 6 0 0 1 6 6v42a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6V12Z" fill={color} fillOpacity="0.72" />
        <rect x="4" y="20" width="78" height="48" rx="6" fill={color} />
        <path d="M4 26a6 6 0 0 1 6-6h66a6 6 0 0 1 6 6v2H4v-2Z" fill="#ffffff" fillOpacity="0.16" />
      </svg>
      <Icon size={26} color="#ffffff" strokeWidth={1.8} style={{ position: "absolute", top: "55%", left: "50%", transform: "translate(-50%, -50%)", opacity: 0.92 }} />
    </span>
  );
}

/** A file manager inspired by KDE Dolphin. The open project's id comes from the
 * window, so it is in the URL. */
export function ProjectsApp({ id = "" }: { id?: string }) {
  const { open, menu } = useOs();
  const [{ trail, at }, setHistory] = useState({ trail: [placeOfArg(id)], at: 0 });
  const [seen, setSeen] = useState(id);
  const [query, setQuery] = useState<string | null>(null);
  const [list, setList] = useState(false);
  const [hint, setHint] = useState<Project | null>(null);
  const [initFilter, setInitFilter] = useState<"all" | InitiativeKind>("all");

  const push = (to: Place) => {
    setHistory({ trail: [...trail.slice(0, at + 1), to], at: at + 1 });
    setQuery(null);
    setHint(null);
  };
  // Opened from elsewhere: search, the terminal, another window.
  if (id !== seen) {
    setSeen(id);
    const nextPlace = placeOfArg(id);
    if (nextPlace !== trail[at]) push(nextPlace);
  }

  const place = trail[at];
  const initId = place.startsWith("init:") ? place.slice(5) : "";
  const activeInit: Initiative | undefined = initId ? initiatives.find((x) => x.id === initId) : undefined;
  const project = projects.find((p) => p.id === idOf(place));
  // A project sits in the folder it was opened from, or else its category.
  const from = trail.slice(0, at).findLast((p) => !p.startsWith("/"));
  const folder = activeInit
    ? "Initiatives"
    : project
      ? (from && from !== HOME ? (from.startsWith("init:") ? "Initiatives" : from) : project.category)
      : place.startsWith("/")
        ? HOME
        : place;

  const tell = (to: Place) => {
    const nextArg = argOfPlace(to);
    setSeen(nextArg);
    if (nextArg !== id) open("projects", nextArg);
  };
  const go = (to: Place) => {
    if (to === place) return setQuery(null);
    push(to);
    tell(to);
  };
  const step = (by: 1 | -1) => {
    setHistory({ trail, at: at + by });
    setQuery(null);
    setHint(null);
    tell(trail[at + by]);
  };

  const q = plain(query ?? "");
  const inInitiativesRoot = folder === "Initiatives" && !activeInit && !project && !q;
  const visibleInitiatives = inInitiativesRoot
    ? initiatives.filter((x) => initFilter === "all" || x.kind === initFilter)
    : [];
  const files = q
    ? projects.filter((p) => plain(`${p.title} ${p.signal} ${p.category} ${p.technologies.join(" ")}`).includes(q))
    : activeInit
      ? projects.filter((p) => (activeInit.projectIds ?? []).includes(p.id))
      : inInitiativesRoot
        ? []
        : inFolder(folder);
  const folders = folder === HOME && !q ? projectCategories : [];
  const browsing = !project || !!q;
  const count = folders.length + visibleInitiatives.length + files.length;

  const sideItem = (name: string, Icon: LucideIcon) => (
    <button key={name} type="button" aria-current={folder === name && !q ? "true" : undefined} onClick={() => go(name)}>
      <Icon size={16} /> {name}
    </button>
  );

  return (
    <div className="fm" data-page={!browsing || undefined}>
      <div className="fm__bar">
        <button type="button" aria-label="Back" disabled={at === 0} onClick={() => step(-1)}>
          <ArrowLeft size={17} />
        </button>
        <button type="button" aria-label="Forward" disabled={at === trail.length - 1} onClick={() => step(1)}>
          <ArrowRight size={17} />
        </button>
        {query === null ? (
          <nav className="fm__path" aria-label="Location">
            <button type="button" onClick={() => go(HOME)}>
              <House size={15} /> {HOME}
            </button>
            {folder !== HOME && (
              <button type="button" onClick={() => go(folder)}>
                {folder}
              </button>
            )}
            {activeInit && (
              <button type="button" onClick={() => go(`init:${activeInit.id}`)}>
                {activeInit.name}
              </button>
            )}
            {project && <b>{title(project)}</b>}
          </nav>
        ) : (
          <input
            className="fm__path"
            type="text"
            autoFocus
            aria-label="Search projects"
            placeholder="Search"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setQuery(null);
              if (e.key === "Enter" && q && files[0]) go(`/${files[0].id}`);
            }}
          />
        )}
        <button type="button" aria-label={query === null ? "Search" : "Close search"} aria-pressed={query !== null} onClick={() => setQuery(query === null ? "" : null)}>
          {query === null ? <Search size={16} /> : <X size={16} />}
        </button>
        {browsing && (
          <button type="button" aria-label={list ? "Show as icons" : "Show as a list"} title={list ? "Show as icons" : "Show as a list"} onClick={() => setList(!list)}>
            {list ? <LayoutGrid size={16} /> : <List size={17} />}
          </button>
        )}
      </div>
      <nav className="fm__side" aria-label="Folders">
        {LIBRARY.map(([name, Icon]) => sideItem(name, Icon))}
        <hr />
        {projectCategories.map((c) => sideItem(c, Folder))}
        <hr />
        <button type="button" onClick={() => open("trash")}>
          <Trash2 size={16} /> Trash
        </button>
      </nav>
      <div className="fm__main" key={q ? "search" : place}>
        {browsing ? (
          <>
            {list && (
              <div className="fm__cols" aria-hidden="true">
                <span>Name</span>
                <span>About</span>
                <span>Made with</span>
              </div>
            )}
            {inInitiativesRoot && (
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginBottom: 14 }}>
                {(["all", "organisation", "community", "event"] as const).map((k) => {
                  const active = initFilter === k;
                  const meta = k === "all" ? null : initiativeKinds[k];
                  const cnt = k === "all" ? initiatives.length : initiatives.filter((x) => x.kind === k).length;
                  return (
                    <button
                      key={k}
                      type="button"
                      className="btn"
                      onClick={() => setInitFilter(k)}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 12.5,
                        padding: "5px 11px",
                        borderColor: active && meta ? meta.color : undefined,
                        background: active ? (meta ? meta.bg : "var(--hover)") : undefined,
                        color: active && meta ? meta.color : undefined,
                        fontWeight: active ? 600 : 500,
                      }}
                    >
                      {meta && (
                        <span
                          aria-hidden="true"
                          style={{ width: 9, height: 9, borderRadius: "50%", background: meta.color, display: "inline-block" }}
                        />
                      )}
                      {meta ? meta.plural : "All"} ({cnt})
                    </button>
                  );
                })}
              </div>
            )}
            {activeInit && (
              <article className="doc" style={{ marginBottom: 20, paddingBottom: 18, borderBottom: "1px solid var(--edge)" }}>
                <div style={{ marginBottom: 8 }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "3px 10px",
                      borderRadius: 999,
                      fontSize: 12,
                      fontWeight: 600,
                      color: initiativeKinds[activeInit.kind].color,
                      background: initiativeKinds[activeInit.kind].bg,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{ width: 7, height: 7, borderRadius: "50%", background: initiativeKinds[activeInit.kind].color }}
                    />
                    {initiativeKinds[activeInit.kind].label}
                  </span>
                </div>
                <h2>{activeInit.name}</h2>
                <p className="doc__lead">
                  {activeInit.role} · {activeInit.period}
                </p>
                <p>{activeInit.summary}</p>
                {(activeInit.links?.length || activeInit.postSlugs?.length) && (
                  <div className="doc__links">
                    {activeInit.links?.map((l) => (
                      <Ext key={l.href} href={l.href}>
                        {l.label}
                      </Ext>
                    ))}
                    {activeInit.postSlugs?.map((slug, idx) => (
                      <button key={slug} type="button" className="btn" onClick={() => open("blog", slug)}>
                        LinkedIn post {activeInit.postSlugs!.length > 1 ? idx + 1 : ""}
                      </button>
                    ))}
                  </div>
                )}
                <h3>Timeline</h3>
                <ol className="route">
                  {activeInit.timeline.map((step) => (
                    <li key={`${step.year}-${step.label}`}>
                      <span>{step.year}</span>
                      <b>{step.label}</b>
                      <p>{step.detail}</p>
                    </li>
                  ))}
                </ol>
                {files.length > 0 && <h3>Projects &amp; products ({files.length})</h3>}
              </article>
            )}
            <ul className={list ? "fm__list" : "fm__grid"} onKeyDown={moveFocus} onPointerLeave={() => setHint(null)}>
              {folders.map((c) => (
                <li key={c}>
                  <button type="button" onClick={() => go(c)}>
                    <FolderIcon emblem={EMBLEM[c]} />
                    <b>{c}</b>
                    {list && <span>{c === "Initiatives" ? `${initiatives.length} folders` : `${inFolder(c).length} projects`}</span>}
                  </button>
                </li>
              ))}
              {visibleInitiatives.map((init) => {
                const meta = initiativeKinds[init.kind];
                const projCount = (init.projectIds ?? []).length;
                return (
                  <li key={init.id}>
                    <button type="button" onClick={() => go(`init:${init.id}`)} title={`${meta.label} · ${init.role}`}>
                      <ColoredFolderIcon color={meta.color} kind={init.kind} />
                      <b>{init.name}</b>
                      {list && <span>{meta.label} · {init.period}</span>}
                      {list && <span>{projCount > 0 ? `${projCount} projects` : init.role}</span>}
                    </button>
                  </li>
                );
              })}
              {files.map((p) => (
                <li key={p.id}>
                  <a
                    href={`/work/${p.id}`}
                    onContextMenu={(e) =>
                      menu(e, [
                        { label: "Open", run: () => go(`/${p.id}`) },
                        { label: "Run the live demo", run: () => open("browser", p.id), off: !p.demo },
                        null,
                        p.trashed
                          ? { label: "Find source in the Trash", run: () => open("trash") }
                          : { label: "Source code on GitHub", run: () => window.open(p.github, "_blank", "noopener") },
                      ])
                    }
                    onPointerEnter={() => setHint(p)}
                    onFocus={() => setHint(p)}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                      e.preventDefault();
                      go(`/${p.id}`);
                    }}
                  >
                    <span className="fm__icon">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img data-shot={!!p.image || undefined} src={p.image ?? `/icons/files/${fileType(p)}.png`} alt="" loading="lazy" draggable={false} />
                      {p.demo && (
                        <i title="Has a live demo">
                          <Play size={11} fill="currentColor" />
                        </i>
                      )}
                    </span>
                    <b>{title(p)}</b>
                    {list && <span>{p.signal}</span>}
                    {list && <span>{p.technologies.slice(0, 3).join(", ")}</span>}
                  </a>
                </li>
              ))}
            </ul>
            {!count && <p className="fm__none">No project matches “{query?.trim()}”. Try a technology, like Python.</p>}
            <p className="fm__status">{hint && !list ? hint.signal : `${count} item${count === 1 ? "" : "s"}`}</p>
          </>
        ) : (
          <ProjectPage project={project!} go={go} siblings={inFolder(folder)} />
        )}
      </div>
    </div>
  );
}

/** Arrow keys move between icons, as in any file manager. */
function moveFocus(e: React.KeyboardEvent<HTMLUListElement>) {
  const items = [...e.currentTarget.querySelectorAll<HTMLElement>("li > *")];
  const i = items.indexOf(document.activeElement as HTMLElement);
  if (i < 0) return;
  const cols = items.filter((x) => x.getBoundingClientRect().top === items[0].getBoundingClientRect().top).length;
  const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key];
  if (!by) return;
  e.preventDefault();
  items[i + by]?.focus();
}

export function FolderIcon({ emblem: Emblem }: { emblem?: LucideIcon }) {
  return (
    <span className="fm__icon" style={{ position: "relative", display: "grid", placeItems: "center" }}>
      <svg width="86" height="72" viewBox="0 0 86 72" fill="none" aria-hidden="true" style={{ filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.18))" }}>
        <path d="M4 12a5 5 0 0 1 5-5h23l7 8h38a5 5 0 0 1 5 5v42a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V12Z" fill="#2980b9" />
        <rect x="4" y="20" width="78" height="47" rx="5" fill="#3daee9" />
        <path d="M4 25a5 5 0 0 1 5-5h68a5 5 0 0 1 5 5v1.5H4V25Z" fill="#ffffff" fillOpacity="0.18" />
      </svg>
      {Emblem && <Emblem className="fm__emblem" style={{ color: "rgba(11, 22, 34, 0.58)", top: "58%" }} />}
    </span>
  );
}

function ProjectPage({ project: p, siblings, go }: { project: Project; siblings: Project[]; go: (to: Place) => void }) {
  const { open } = useOs();
  const next = siblings[(siblings.indexOf(p) + 1) % siblings.length];

  return (
    <article className="doc">
      <h2>{p.title}</h2>
      <p className="doc__lead">{p.signal}</p>
      <div className="doc__links">
        {p.demo && (
          <button type="button" className="btn btn--solid" onClick={() => open("browser", p.id)}>
            <Play size={14} /> Try it here
          </button>
        )}
        {p.demo && <Ext href={p.demo}>Open in a new tab</Ext>}
        {p.trashed ? (
          <button type="button" className="btn" onClick={() => open("trash")}>
            <Trash2 size={14} /> Source is in the Trash
          </button>
        ) : (
          <Ext href={p.github}>Source code</Ext>
        )}
        {p.links?.map((l) => (
          <Ext key={l.href} href={l.href}>
            {l.label}
          </Ext>
        ))}
      </div>
      {p.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="doc__shot" src={p.image} alt={`Screenshot of ${title(p)}`} />
      )}
      <h3>Why it exists</h3>
      <p>{p.problem}</p>
      <h3>How it works</h3>
      {p.architectureLayers?.length ? (
        <dl>
          {p.architectureLayers.map((l) => (
            <div key={l.label}>
              <dt>{l.label}</dt>
              <dd>{l.description}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <ul>
          {p.architecture.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      )}
      <h3>How it turned out</h3>
      <p>{p.impact}</p>
      <h3>Built with</h3>
      <ul className="tags">
        {p.technologies.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {next !== p && (
        <button type="button" className="btn fm__next" onClick={() => go(`/${next.id}`)}>
          Next: {title(next)} <ArrowRight size={14} />
        </button>
      )}
    </article>
  );
}

export function Ext({ href, children, solid }: { href: string; children: React.ReactNode; solid?: boolean }) {
  return (
    <a className={solid ? "btn btn--solid" : "btn"} href={href} target="_blank" rel="noreferrer">
      {children} <ArrowUpRight size={14} />
    </a>
  );
}
