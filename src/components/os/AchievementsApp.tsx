"use client";

import {
  Award,
  BadgeCheck,
  Brain,
  Check,
  ChevronLeft,
  ChevronRight,
  Code,
  Copy,
  FileText,
  Images,
  Medal,
  Search,
  Sparkles,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { linkedin } from "@/data/portfolio";

type View = "showcase" | "honors" | "scores" | "certs" | "gallery";

const HIGHLIGHTS = [
  {
    icon: Trophy,
    tone: "#f59e0b",
    badge: "Rank 13",
    title: "National Cyber Olympiad",
    subtitle: "99.69 percentile · International",
    description: "Secured International Rank 13 in the National Cyber Olympiad, demonstrating strong aptitude in cybersecurity and informatics.",
  },
  {
    icon: Brain,
    tone: "#8b5cf6",
    badge: "1st Place",
    title: "IBM Qiskit Hackathon (TechnoVIT '25)",
    subtitle: "Team Hardware Homies · Quantum",
    description: "Built a project comparing RNNs against Quantum Reservoir Computing & QSVC to forecast renewable energy sources using historic weather data.",
  },
  {
    icon: Medal,
    tone: "#3b82f6",
    badge: "Top 50",
    title: "Cyber & Informatics Olympiads",
    subtitle: "International Ranks 27 & 49",
    description: "Top-tier global rankings across both Cyber and Informatics Olympiads competing against thousands of students worldwide.",
  },
  {
    icon: Users,
    tone: "#10b981",
    badge: "Winner",
    title: "Toastmasters Area Conclave",
    subtitle: "Best Prepared Speaker",
    description: "Won Best Prepared Speaker at the Area Conclave and 3rd place in both Humorous & Evaluation Speech contests at Sophrosyne VIT.",
  },
  {
    icon: Code,
    tone: "#06b6d4",
    badge: "Lead",
    title: "V-Vortex 2026 & V-Medithon 3.0",
    subtitle: "Student Coordinator · VIT Chennai",
    description: "Coordinated flagship SCOPE VIT Chennai hackathons—including V-Medithon 3.0 (1,500+ registrations, 750+ shortlisted across 30 colleges).",
  },
  {
    icon: Award,
    tone: "#ec4899",
    badge: "Paid Bounty",
    title: "CDAC BOSS OS Bug Bounty",
    subtitle: "July 2026 · VIT Chennai Team",
    description: "Submitted a verified paid security vulnerability during the CDAC BOSS OS Bug Bounty representing VIT Chennai.",
  },
];

const CERTIFICATES = [
  { src: "/images/27206ff1c949332fb771b1ed47cf9360842d1c15.jpg", caption: "Olympiad Certificate 1" },
  { src: "/images/5ad34b824f27ba390e5ca5ddfe68eaff38d90250.jpg", caption: "Olympiad Certificate 2" },
  { src: "/images/f999e6c4c4873a017e8adea2deac8a2df619af42.jpg", caption: "Olympiad Certificate 3" },
  { src: "/images/b1774124e501c27920005d9b88efb1ef70645ef5.jpg", caption: "Olympiad Certificate 4" },
  { src: "/images/cb95a342b9198f456d15e2a36ffa3cc346d8beb4.jpg", caption: "Olympiad Certificate 5" },
  { src: "/images/88b5416b27a1b700a849413f75b0c187855837df.jpg", caption: "Olympiad Certificate 6" },
  { src: "/images/5a401c31986f8760c91d0cd05de750cee8fafe39.png", caption: "IBM Qiskit Certificate 1" },
  { src: "/images/ef00ce28ba4cf4b6d845256106c82932b6dca68c.png", caption: "IBM Qiskit Certificate 2" },
];

function TrophySculpture({ kind, tone }: { kind: "cup" | "shield" | "medal"; tone: "gold" | "silver" | "violet" }) {
  const gradId = `tg-${kind}-${tone}`;
  const stops =
    tone === "gold"
      ? ["#fff3b0", "#f59e0b", "#92400e"]
      : tone === "silver"
        ? ["#f8fafc", "#94a3b8", "#334155"]
        : ["#e9d5ff", "#a855f7", "#4c1d95"];

  if (kind === "shield") {
    return (
      <svg viewBox="0 0 96 108" className="tc__svg" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={stops[0]} />
            <stop offset="50%" stopColor={stops[1]} />
            <stop offset="100%" stopColor={stops[2]} />
          </linearGradient>
        </defs>
        <path d="M48 8 L82 22 L78 58 C74 78 60 90 48 96 C36 90 22 78 18 58 L14 22 Z" fill={`url(#${gradId})`} stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
        <path d="M48 20 L69 29 L66 56 C63 70 55 79 48 84 C41 79 33 70 30 56 L27 29 Z" fill="rgba(0,0,0,0.22)" />
        <polygon points="48,32 52,44 65,44 55,52 59,64 48,57 37,64 41,52 31,44 44,44" fill={stops[0]} />
        <rect x="28" y="96" width="40" height="8" rx="3" fill="#2c1d12" stroke="#b0894a" strokeWidth="1" />
      </svg>
    );
  }

  if (kind === "medal") {
    return (
      <svg viewBox="0 0 96 108" className="tc__svg" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={stops[0]} />
            <stop offset="50%" stopColor={stops[1]} />
            <stop offset="100%" stopColor={stops[2]} />
          </linearGradient>
        </defs>
        <path d="M32 6 L44 38 L52 38 L64 6 L54 6 L48 26 L42 6 Z" fill="#b91c1c" />
        <circle cx="48" cy="60" r="28" fill={`url(#${gradId})`} stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" />
        <circle cx="48" cy="60" r="21" fill="none" stroke="rgba(0,0,0,0.28)" strokeWidth="2" />
        <polygon points="48,43 52,54 64,54 54,61 58,72 48,65 38,72 42,61 32,54 44,54" fill={stops[0]} />
        <rect x="26" y="92" width="44" height="10" rx="3" fill="#2c1d12" stroke="#b0894a" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 96 108" className="tc__svg" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={stops[0]} />
          <stop offset="48%" stopColor={stops[1]} />
          <stop offset="100%" stopColor={stops[2]} />
        </linearGradient>
      </defs>
      <path d="M26 20 C10 20 10 46 26 48" fill="none" stroke={`url(#${gradId})`} strokeWidth="5" strokeLinecap="round" />
      <path d="M70 20 C86 20 86 46 70 48" fill="none" stroke={`url(#${gradId})`} strokeWidth="5" strokeLinecap="round" />
      <path d="M26 12 H70 V42 C70 59 59 68 48 68 C37 68 26 59 26 42 Z" fill={`url(#${gradId})`} stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
      <rect x="33" y="18" width="6" height="32" rx="3" fill="rgba(255,255,255,0.35)" />
      <rect x="42" y="68" width="12" height="16" fill={`url(#${gradId})`} />
      <rect x="30" y="83" width="36" height="6" rx="2" fill={`url(#${gradId})`} />
      <rect x="22" y="89" width="52" height="13" rx="3" fill="#2c1d12" stroke="#c89d54" strokeWidth="1.2" />
    </svg>
  );
}

/** Native OS Trophy Case / Awards + Certificate Gallery app. */
export function AchievementsApp() {
  const [view, setView] = useState<View>("showcase");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [activeTrophy, setActiveTrophy] = useState<number>(1);

  const q = query.trim().toLowerCase();

  const honors = useMemo(
    () =>
      linkedin.honors.filter(
        (h) =>
          !q ||
          h.title.toLowerCase().includes(q) ||
          h.issuer.toLowerCase().includes(q) ||
          h.description.toLowerCase().includes(q),
      ),
    [q],
  );

  const scores = useMemo(
    () =>
      linkedin.testScores.filter(
        (t) =>
          !q ||
          t.title.toLowerCase().includes(q) ||
          t.score.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q),
      ),
    [q],
  );

  const certs = useMemo(
    () =>
      linkedin.certifications.filter(
        (c) =>
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.issuer.toLowerCase().includes(q) ||
          c.credentialId.toLowerCase().includes(q),
      ),
    [q],
  );

  const highlights = useMemo(
    () =>
      HIGHLIGHTS.filter(
        (h) =>
          !q ||
          h.title.toLowerCase().includes(q) ||
          h.subtitle.toLowerCase().includes(q) ||
          h.description.toLowerCase().includes(q),
      ),
    [q],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? null : (i - 1 + CERTIFICATES.length) % CERTIFICATES.length));
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? null : (i + 1) % CERTIFICATES.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const copyCred = (id: string) => {
    navigator.clipboard.writeText(id).then(
      () => {
        setCopiedId(id);
        window.setTimeout(() => setCopiedId(null), 1600);
      },
      () => {},
    );
  };

  return (
    <div className="awards">
      <aside className="awards__side" aria-label="Awards navigation">
        <div className="awards__brand">
          <Trophy size={18} />
          <span>Awards</span>
        </div>

        <label className="awards__search">
          <Search size={14} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search awards"
            aria-label="Search awards"
          />
        </label>

        <nav className="awards__nav">
          <button type="button" aria-current={view === "showcase" ? "true" : undefined} onClick={() => setView("showcase")}>
            <Sparkles size={14} />
            <span>Showcase</span>
            <small>{HIGHLIGHTS.length}</small>
          </button>
          <button type="button" aria-current={view === "honors" ? "true" : undefined} onClick={() => setView("honors")}>
            <Medal size={14} />
            <span>Honors &amp; Awards</span>
            <small>{linkedin.honors.length}</small>
          </button>
          <button type="button" aria-current={view === "scores" ? "true" : undefined} onClick={() => setView("scores")}>
            <FileText size={14} />
            <span>Test Scores</span>
            <small>{linkedin.testScores.length}</small>
          </button>
          <button type="button" aria-current={view === "certs" ? "true" : undefined} onClick={() => setView("certs")}>
            <BadgeCheck size={14} />
            <span>Certifications</span>
            <small>{linkedin.certifications.length}</small>
          </button>
          <button type="button" aria-current={view === "gallery" ? "true" : undefined} onClick={() => setView("gallery")}>
            <Images size={14} />
            <span>Gallery</span>
            <small>{CERTIFICATES.length}</small>
          </button>
        </nav>
      </aside>

      <main className="awards__main">
        <div className="awards__inner">
          {view === "showcase" && (
            <>
              <header className="awards__head">
                <div>
                  <h2>Trophy Case</h2>
                  <p>Click any trophy plaque to inspect it, or click a framed certificate to enlarge it.</p>
                </div>
              </header>

              <div className="tc" role="region" aria-label="Physical Trophy Cabinet">
                <div className="tc__crown" />
                <div className="tc__interior">
                  <div className="tc__spotlights" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="tc__glass" aria-hidden="true" />

                  {/* Shelf 1: Physical Trophies & Shields */}
                  <div className="tc__row">
                    {[
                      { idx: 0, kind: "shield" as const, tone: "silver" as const },
                      { idx: 1, kind: "cup" as const, tone: "gold" as const },
                      { idx: 3, kind: "medal" as const, tone: "gold" as const },
                      { idx: 5, kind: "shield" as const, tone: "violet" as const },
                    ].map((item) => {
                      const h = HIGHLIGHTS[item.idx];
                      const selected = activeTrophy === item.idx;
                      return (
                        <button
                          key={h.title}
                          type="button"
                          className={`tc__item${selected ? " tc__item--active" : ""}`}
                          onClick={() => setActiveTrophy(item.idx)}
                        >
                          <TrophySculpture kind={item.kind} tone={item.tone} />
                          <span className="tc__plaque">
                            <strong>{h.badge}</strong>
                            <small>{h.title}</small>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="tc__shelf" aria-hidden="true" />

                  {/* Shelf 2: Framed IBM Qiskit & Olympiad Certificates */}
                  <div className="tc__row tc__row--frames">
                    {[6, 7, 0, 1].map((certIdx) => {
                      const c = CERTIFICATES[certIdx];
                      return (
                        <button key={c.src} type="button" className="tc__framewrap" onClick={() => setLightbox(certIdx)}>
                          <span className="tc__frame">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={c.src} alt={c.caption} loading="lazy" />
                          </span>
                          <span className="tc__plaque tc__plaque--sm">
                            <small>{c.caption}</small>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="tc__shelf" aria-hidden="true" />
                </div>
                <div className="tc__base" />
              </div>

              {HIGHLIGHTS[activeTrophy] && (
                <article className="tc__detail">
                  <div>
                    <span className="awards__badge" style={{ color: "#f59e0b", background: "#f59e0b1f" }}>
                      {HIGHLIGHTS[activeTrophy].badge}
                    </span>
                    <h3>{HIGHLIGHTS[activeTrophy].title}</h3>
                    <small>{HIGHLIGHTS[activeTrophy].subtitle}</small>
                    <p>{HIGHLIGHTS[activeTrophy].description}</p>
                  </div>
                  <button type="button" className="btn" onClick={() => setView("gallery")}>
                    Open Gallery ({CERTIFICATES.length})
                  </button>
                </article>
              )}

              <div className="awards__stats" style={{ marginTop: 18 }}>
                <button type="button" onClick={() => setView("honors")}>
                  <strong>{linkedin.honors.length}</strong>
                  <span>Honors</span>
                </button>
                <button type="button" onClick={() => setView("scores")}>
                  <strong>{linkedin.testScores.length}</strong>
                  <span>Test Scores</span>
                </button>
                <button type="button" onClick={() => setView("certs")}>
                  <strong>{linkedin.certifications.length}</strong>
                  <span>Credentials</span>
                </button>
                <button type="button" onClick={() => setView("gallery")}>
                  <strong>{CERTIFICATES.length}</strong>
                  <span>Certificates</span>
                </button>
              </div>
            </>
          )}

          {view === "honors" && (
            <>
              <header className="awards__head">
                <div>
                  <h2>Honors &amp; Awards</h2>
                  <p>{honors.length} record{honors.length === 1 ? "" : "s"} from LinkedIn &amp; school archives.</p>
                </div>
              </header>
              <div className="awards__list">
                {honors.map((h) => (
                  <article key={h.title} className="awards__rowcard">
                    <span className="awards__medal awards__medal--sm" style={{ background: "#f59e0b22", color: "#f59e0b", borderColor: "#f59e0b44" }}>
                      <Medal size={18} />
                    </span>
                    <div>
                      <div className="awards__rowtop">
                        <h3>{h.title}</h3>
                        <span>{h.date}</span>
                      </div>
                      <small>{h.issuer}{h.associated ? ` · ${h.associated}` : ""}</small>
                      <p>{h.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {view === "scores" && (
            <>
              <header className="awards__head">
                <div>
                  <h2>Test Scores</h2>
                  <p>Verified academic exams, entrance ranks &amp; olympiad percentiles.</p>
                </div>
              </header>
              <div className="awards__tablewrap">
                <table className="awards__table">
                  <thead>
                    <tr>
                      <th>Exam</th>
                      <th>Score / Rank</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scores.map((t) => (
                      <tr key={t.title}>
                        <td>
                          <strong>{t.title}</strong>
                          <small>{t.description}</small>
                        </td>
                        <td>
                          <span className="awards__scorepill">{t.score}</span>
                        </td>
                        <td className="awards__date">{t.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {view === "certs" && (
            <>
              <header className="awards__head">
                <div>
                  <h2>Licenses &amp; Certifications</h2>
                  <p>{certs.length} credential{certs.length === 1 ? "" : "s"} with copyable IDs.</p>
                </div>
              </header>
              <div className="awards__creds">
                {certs.map((c) => (
                  <article key={c.title} className="awards__cred">
                    <div className="awards__credtop">
                      <BadgeCheck size={19} style={{ color: "var(--accent, #3b82f6)" }} />
                      <span>{c.issued}</span>
                    </div>
                    <h3>{c.title}</h3>
                    <small>{c.issuer}</small>
                    {c.credentialId && (
                      <div className="awards__credid">
                        <code>{c.credentialId}</code>
                        <button type="button" onClick={() => copyCred(c.credentialId)} title="Copy credential ID">
                          {copiedId === c.credentialId ? <Check size={13} /> : <Copy size={13} />}
                        </button>
                      </div>
                    )}
                    {c.skills.length > 0 && (
                      <div className="news__chips" style={{ marginTop: 8 }}>
                        {c.skills.map((s) => (
                          <span key={s} className="news__chip">{s}</span>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </>
          )}

          {view === "gallery" && (
            <>
              <header className="awards__head">
                <div>
                  <h2>Certificate Gallery</h2>
                  <p>Click any scan to inspect full-size. Use arrow keys to browse.</p>
                </div>
              </header>
              <div className="awards__gallery">
                {CERTIFICATES.map((c, idx) => (
                  <button key={c.src} type="button" className="awards__photo" onClick={() => setLightbox(idx)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.src} alt={c.caption} loading="lazy" />
                    <span>{c.caption}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      {lightbox !== null && (
        <div className="awards__lightbox" role="dialog" aria-modal="true" aria-label={CERTIFICATES[lightbox].caption} onClick={() => setLightbox(null)}>
          <div className="awards__lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="awards__lb-close" aria-label="Close" onClick={() => setLightbox(null)}>
              <X size={18} />
            </button>
            <button
              type="button"
              className="awards__lb-nav awards__lb-prev"
              aria-label="Previous certificate"
              onClick={() => setLightbox((lightbox - 1 + CERTIFICATES.length) % CERTIFICATES.length)}
            >
              <ChevronLeft size={22} />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={CERTIFICATES[lightbox].src} alt={CERTIFICATES[lightbox].caption} />
            <button
              type="button"
              className="awards__lb-nav awards__lb-next"
              aria-label="Next certificate"
              onClick={() => setLightbox((lightbox + 1) % CERTIFICATES.length)}
            >
              <ChevronRight size={22} />
            </button>
            <div className="awards__lb-cap">
              <span>{CERTIFICATES[lightbox].caption}</span>
              <small>
                {lightbox + 1} / {CERTIFICATES.length}
              </small>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
