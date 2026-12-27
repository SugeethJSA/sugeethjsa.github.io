"use client";

import {
  ArrowUpRight,
  Compass,
  ExternalLink,
  Heart,
  Mail,
  Newspaper,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { useOs } from "./context";

type Section = "card" | "traits" | "action" | "links";

const TRAITS = [
  { label: "Extraverted (E)", opposite: "Introverted (I)", pct: 68, color: "#4298b4", note: "Energized by connecting with teams, clubs, and public speaking." },
  { label: "Intuitive (N)", opposite: "Observant (S)", pct: 74, color: "#e4ae3a", note: "Drawn to big-picture systems, quantum-classical OS design, and future ideas." },
  { label: "Feeling (F)", opposite: "Thinking (T)", pct: 64, color: "#33a474", note: "Values empathy, harmony, and lifting people up alongside engineering rigor." },
  { label: "Judging (J)", opposite: "Prospecting (P)", pct: 71, color: "#88619a", note: "Structured planner—from governance charters at Project Troopers to FFCS tools." },
  { label: "Turbulent (-T)", opposite: "Assertive (-A)", pct: 62, color: "#f25e62", note: "Driven by continuous improvement, feedback, and setting high personal standards." },
];

const LINKS = [
  {
    label: "16Personalities — ENFJ (Protagonist) Profile",
    url: "https://www.16personalities.com/enfj-personality",
    note: "Official deep-dive into ENFJ strengths, weaknesses, friendships & career paths.",
  },
  {
    label: "16Personalities — Strengths & Weaknesses",
    url: "https://www.16personalities.com/enfj-strengths-and-weaknesses",
    note: "Detailed breakdown of Protagonist leadership traits and growth areas.",
  },
  {
    label: "16Personalities — Career Paths",
    url: "https://www.16personalities.com/enfj-careers",
    note: "How Protagonists thrive in leadership, mentoring, and collaborative roles.",
  },
  {
    label: "Take the Free Personality Test",
    url: "https://www.16personalities.com/free-personality-test",
    note: "Compare your personality type on 16Personalities.",
  },
];

/** Native Contacts-style profile app for Sugeeth's ENFJ-T (Protagonist) personality. */
export function PersonalityApp() {
  const { open } = useOs();
  const [section, setSection] = useState<Section>("card");

  return (
    <div className="ct">
      <aside className="ct__side" aria-label="Contacts sidebar">
        <div className="ct__sidetitle">
          <Users size={15} />
          <span>Contacts</span>
        </div>

        <button
          type="button"
          className="ct__mini"
          aria-current={section === "card" ? "true" : undefined}
          onClick={() => setSection("card")}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={profile.avatar} alt={profile.name} width={36} height={36} />
          <div>
            <strong>{profile.name}</strong>
            <small>ENFJ-T · Protagonist</small>
          </div>
        </button>

        <span className="ct__label">Sections</span>
        <nav className="ct__nav">
          <button type="button" aria-current={section === "card" ? "true" : undefined} onClick={() => setSection("card")}>
            <User size={14} /> Profile Card
          </button>
          <button type="button" aria-current={section === "traits" ? "true" : undefined} onClick={() => setSection("traits")}>
            <Compass size={14} /> 5 Trait Axes
          </button>
          <button type="button" aria-current={section === "action" ? "true" : undefined} onClick={() => setSection("action")}>
            <Sparkles size={14} /> In Action
          </button>
          <button type="button" aria-current={section === "links" ? "true" : undefined} onClick={() => setSection("links")}>
            <ExternalLink size={14} /> 16Personalities
          </button>
        </nav>

        <div className="ct__sidefoot">
          <span className="ct__typebadge">ENFJ-T</span>
          <small>The Protagonist · Diplomat</small>
        </div>
      </aside>

      <main className="ct__main">
        <div className="ct__card">
          <header className="ct__hero">
            <div className="ct__avatarwrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.avatar} alt={profile.name} width={96} height={96} />
              <span className="ct__pill">ENFJ-T</span>
            </div>
            <div>
              <h2>{profile.name}</h2>
              <p className="ct__sub">The Protagonist · Diplomat Role · Turbulent Identity</p>
              <div className="ct__actions">
                <a
                  className="btn btn--solid"
                  href="https://www.16personalities.com/enfj-personality"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ArrowUpRight size={14} /> 16Personalities
                </a>
                <button type="button" className="btn" onClick={() => open("about")}>
                  <User size={14} /> About Me
                </button>
                <button type="button" className="btn" onClick={() => open("blog", "my-story-and-linkedin-archive")}>
                  <Newspaper size={14} /> News
                </button>
                <button type="button" className="btn" onClick={() => open("contact")}>
                  <Mail size={14} /> Contact
                </button>
              </div>
            </div>
          </header>

          {(section === "card" || section === "traits") && (
            <section className="ct__group">
              <h3>Personality Overview</h3>
              <dl className="ct__fields">
                <div>
                  <dt>MBTI Type</dt>
                  <dd><strong>ENFJ-T</strong> — Extraverted, Intuitive, Feeling, Judging (Turbulent)</dd>
                </div>
                <div>
                  <dt>Archetype</dt>
                  <dd>The Protagonist (Diplomat Group — NF)</dd>
                </div>
                <div>
                  <dt>Core Drive</dt>
                  <dd>Connecting people, inspiring growth, and turning ideas into action.</dd>
                </div>
                <div>
                  <dt>Mindset</dt>
                  <dd>
                    The Turbulent aspect drives continuous improvement—setting high standards, learning from feedback,
                    and leveling up across systems engineering, public speaking, and shortcuts.
                  </dd>
                </div>
              </dl>
            </section>
          )}

          {section === "traits" && (
            <section className="ct__group">
              <h3>5 Trait Dimensions</h3>
              <div className="ct__traits">
                {TRAITS.map((t) => (
                  <div key={t.label} className="ct__trait">
                    <div className="ct__traittop">
                      <strong>{t.label}</strong>
                      <span>{t.pct}%</span>
                      <small>{t.opposite}</small>
                    </div>
                    <div className="ct__bar">
                      <span style={{ width: `${t.pct}%`, background: t.color }} />
                    </div>
                    <p>{t.note}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(section === "card" || section === "action") && (
            <section className="ct__group">
              <h3>ENFJ-T in Action</h3>
              <dl className="ct__fields">
                <div>
                  <dt>Leadership</dt>
                  <dd>Student Coordinator for <strong>V-Vortex 2026</strong> &amp; <strong>V-Medithon 3.0</strong>, Program Representative for ECM VITC&apos;29, Chairperson at Amaze Continuity Projects.</dd>
                </div>
                <div>
                  <dt>Speaking</dt>
                  <dd><strong>Toastmasters International</strong> — Area F4 Co-Asst Area Director, Persuasive Influence Proficient, Best Prepared Speaker at Area Conclave.</dd>
                </div>
                <div>
                  <dt>Community</dt>
                  <dd>Co-Founder of <strong>Project Troopers</strong> &amp; <strong>AmazeCP</strong>, building free student tools, governance frameworks, and Apple Shortcuts on RoutineHub.</dd>
                </div>
                <div>
                  <dt>Values</dt>
                  <dd><Heart size={12} style={{ display: "inline", marginRight: 5, color: "#10b981" }} />Health · Education · Science &amp; Technology · Environment · Human Rights</dd>
                </div>
              </dl>
            </section>
          )}

          <section className="ct__group">
            <h3>16Personalities Links</h3>
            <div className="ct__links">
              {LINKS.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="ct__linkrow">
                  <div>
                    <strong>{l.label}</strong>
                    <small>{l.note}</small>
                  </div>
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
