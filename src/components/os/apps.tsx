"use client";

import { ChevronLeft, ChevronRight, Copy, Download, Grid2x2, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { demos } from "@/data/demos";
import { photos } from "@/data/media";
import { experience, journey, linkedin, profile, projects, skillClusters } from "@/data/portfolio";
import { useGitHubActivity } from "@/hooks/useGitHubActivity";
import { AchievementsApp } from "./AchievementsApp";
import { BlogApp } from "./BlogApp";
import { BrowserApp } from "./BrowserApp";
import { DocsApp } from "./DocsApp";
import { CalculatorApp } from "./CalculatorApp";
import { useOs, type AppId } from "./context";
import { Ext, ProjectsApp } from "./ProjectsApp";
import { EditorApp } from "./EditorApp";
import { MonitorApp } from "./MonitorApp";
import { SettingsApp } from "./SettingsApp";
import { TrashApp } from "./TrashApp";
import { Terminal } from "./Terminal";

export type AppDef = {
  title: string;
  /** Default window size. */
  size: [number, number];
  /** The page that opens with this app already running. */
  path?: string;
  View: React.ComponentType<{ arg?: string }>;
};

/* ---------- me ---------- */

function About() {
  const { open } = useOs();
  return (
    <article className="doc">
      <div className="badge">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={profile.avatar} alt={profile.name} width={148} height={148} />
        <div>
          <h2>{profile.name}</h2>
          <p>{profile.role}</p>
          <p>{profile.education}</p>
          <p>{profile.location}</p>
        </div>
      </div>
      <p>{profile.bio}</p>
      <p><em>Sugeeth @ Work</em> — A fresher studying B.Tech Electronics and Computer Engineering at VIT Chennai, passionate about Artificial Intelligence, Hardware-Software Integration, Quantum Computing, IoT, and Robotics.</p>
      <div className="doc__links">
        <button type="button" className="btn btn--solid" onClick={() => open("projects")}>See my projects</button>
        <button type="button" className="btn" onClick={() => open("resume")}>Read my résumé</button>
        <button type="button" className="btn" onClick={() => open("contact")}>Get in touch</button>
      </div>

      <h3>What I work with</h3>
      <dl>
        {skillClusters.map((c) => (
          <div key={c.label}>
            <dt>{c.label}</dt>
            <dd>
              <ul className="tags">
                {c.modules.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <h3>How I got here</h3>
      <ol className="route">
        {journey.map((j) => (
          <li key={j.label}>
            <span>{j.year}</span>
            <b>{j.label}</b>
            <p>{j.detail}</p>
          </li>
        ))}
      </ol>

      <h3>Why ECM?</h3>
      <p>Why would one take such a wild course? Electronics and Computer Engineering seem like the best of none. On one hand, there's the exciting world of Electronics and Communications Engineering that I'm missing out. On the other, Computer Engineering has always been the most magnanimous choice for most of the Gen Z kids.</p>
      <p>I took ECM (as it is called), because I was inspired by Dave Cutler, the architect of most of the world's underlying code for most popular operating systems, Windows NT being one of the broadly known ones.</p>
      <p>The people around him were inspired by his innate understanding of the computer technology and the electronic circuitry that worked in tandem harmony to bring the computer to life. As one of the best engineers to have ever lived, he has left a legacy to be desired and followed. Thus I began my journey in life with the aim to create the world's next game-changing operating system, that would fundamentally change our perception of humanity.</p>

      <h3>Schooling</h3>
      <p>I grew up in the urban and rapidly developing areas of Chennai and its outskirts. I studied across multiple schools over the time of my life, including my elementary schooling in Woodbury Elementary, Minnesota, US as well as in Don Bosco School of Excellence, Chennai.</p>
      <p>I finally finished both my secondary education and senior secondary education under the CBSE at the same school, after which I graduated with a 95.2% in the Boards. Currently, I am pursuing my B.Tech ECM over at VIT Chennai.</p>
      <p>I am technically strong in Physics and very proficient in Computers. I am especially skilled in AI, thanks to the CBSE Intel AI collaboration.</p>

      <h3>Technical Interests</h3>
      <p>I was fascinated with Electronics and Computer Science from a very young age. I have explored the domain of Robotics with the help of the Vex Robotics Toolkit. At the same time, I love developing meaningful software applications for people to use.</p>
      <p>I often love to participate in hackathons as they increase curiosity and spark innovation. My team and I built a project comparing RNNs against Quantum Reservoir Computing to forecast renewable energy, which bagged first place in the <strong>IBM Qiskit Hackathon</strong>.</p>

      <h3>MBTI: ENFJ-T (The Protagonist)</h3>
      <p>As an ENFJ-T (Extraverted, Intuitive, Feeling, Judging — Turbulent), I thrive on connecting with people, inspiring growth, and turning ideas into action. Protagonists are natural-born leaders who can rally teams around a shared vision — a trait I have exercised as Student Coordinator for V-Vortex 2026 and as a frequent speaker at Toastmasters.</p>
      <p>The Turbulent aspect drives my continuous improvement mindset: I set high standards, learn voraciously from feedback, and am always looking for ways to level up — whether that is debugging a complex system, preparing a conference talk, or refining a shortcut on RoutineHub.</p>

      <h3>Toastmasters &amp; Public Speaking</h3>
      <p>I am an active member of Toastmasters, where I have honed my public speaking, evaluation, and leadership skills. I won <strong>Best Prepared Speaker</strong> at the Area Conclave competition, and regularly participate in club meetings to deliver speeches and take on leadership roles.</p>
      <p>Through Toastmasters, I have learned to structure compelling narratives, think on my feet during Table Topics, and provide constructive evaluations — skills that translate directly into my technical presentations and team collaborations.</p>

      <h3>Apple Shortcuts &amp; Me</h3>
      <p>I create shortcuts for the Apple Shortcuts app as a hobby, for the love and fun of it. I publish my shortcuts on <a className="link" href="https://routinehub.co/user/Sugeeth" target="_blank" rel="noreferrer">RoutineHub</a>.</p>
      <p><strong>Spring Series</strong> — These shortcuts are a set of everyday utilities that any person might need for their digital life. They give a much-needed fresh breath of air to any person's phone; making a person's life a bit easier or secure and giving them peace of mind; knowing that there exists a tool to cater to their needs.</p>
      <ul>
        <li><strong>Spring Lock</strong> — Shortcut to lock apps on iPhone using a proof-of-concept automation with CryptoKit encryption and 2FA. <button type="button" className="link" onClick={() => open("docs")}>View Docs</button></li>
        <li><strong>Spring PDF Tools</strong> — Offline, on-device PDF manipulation utility for iPhones — split, merge, convert, and more. <button type="button" className="link" onClick={() => open("docs")}>View Docs</button></li>
        <li><strong>Spring Updater</strong> — Planned successor to Ultimate Updater, designed for seamless update management across Spring shortcuts.</li>
      </ul>

      <h3>Other Mini-Projects</h3>
      <ul>
        <li><strong>AmazeSort</strong> — Sort through files and place them in directories using Rule-based and AI-based approaches.</li>
        <li><strong>Web Scraper</strong> — Developed with 180DC VIT Chennai to extract social media links and metadata for AI processing.</li>
        <li><strong>Smart Posture Sensor</strong> — Hardware project using gyroscopes to detect incorrect posture and alert the user.</li>
      </ul>

      <h3>Tools &amp; Skills</h3>
      <ul>
        <li><strong>Languages:</strong> Python, HTML, C, PowerShell</li>
        <li><strong>Systems:</strong> Linux, macOS, Windows Administration</li>
        <li><strong>Design:</strong> PowerPoint, WePik, Canva, iMovie (Video Editing)</li>
        <li><strong>DevOps:</strong> Docker (used to deploy CTF challenges)</li>
        <li><strong>Soft Skills:</strong> Leadership, Oratory, Event Coordination (V-Vortex 2026 Lead)</li>
      </ul>

      <h3>Engineering Mindset</h3>
      <p>I approach problem-solving by breaking complex issues into smaller, manageable parts and testing solutions step by step. When troubleshooting, I rely on logical reasoning, careful observation, and learning from errors rather than avoiding them. Through projects and experiments, I have developed an engineering mindset focused on curiosity, precision, adaptability, and continuous improvement.</p>

      <h3>Learning Beyond the Classroom</h3>
      <p>I don't believe that a classroom can teach you everything. I have attended multiple computer-science workshops to enhance my knowledge:</p>
      <ul>
        <li><strong>Decode DSA 2.0</strong> by Abdul Bari - Discovering tricks behind Data Structures and Algorithms.</li>
        <li><strong>Google Cloud Course Study Program</strong> - Learning about cloud infrastructure.</li>
        <li><strong>Introduction to Azure AI</strong> - Deploying AI models using Azure tools.</li>
      </ul>

      <h3>Achievements</h3>
      <p>I have won multiple accolades at the state, national, and international levels:</p>
      <ul>
        <li>International Rank 13 in the National Cyber Olympiad (99.69 percentile).</li>
        <li>International Ranks 27 and 49 in Cyber and Informatics Olympiads.</li>
        <li>1st place in the IBM Qiskit Hackathon during TechnoVIT 2025.</li>
      </ul>

      <h3>Career Goal</h3>
      <p>My long-term career goal is to work at the intersection of quantum technology and operating system design, where foundational computing meets next-generation physics. I aim to leverage advances in quantum computing to architect operating systems that can efficiently manage hybrid classical—quantum resources, abstract complex hardware, and make quantum capabilities accessible, scalable, and reliable.</p>

      <h3>LinkedIn Profile ({linkedin.profile.followers.toLocaleString("en")} followers · {linkedin.profile.connections} connections)</h3>
      <p><strong>{linkedin.profile.name}</strong> ({linkedin.profile.pronouns}) — {linkedin.profile.headline}</p>
      <p><strong>Location:</strong> {linkedin.profile.location} · <strong>Causes:</strong> {linkedin.profile.causes.join(" · ")}</p>

      <h3>Education (All {linkedin.education.length})</h3>
      <ul>
        {linkedin.education.map((ed) => (
          <li key={`${ed.school}-${ed.period}`}>
            <strong>{ed.school}</strong> — {ed.degree} ({ed.period}){ed.grade ? ` · Grade: ${ed.grade}` : ""}
            <p>{ed.description}</p>
            {ed.activities && <p><em>Activities &amp; societies:</em> {ed.activities}</p>}
          </li>
        ))}
      </ul>

      <h3>Licenses &amp; Certifications ({linkedin.certifications.length})</h3>
      <ul>
        {linkedin.certifications.map((c) => (
          <li key={c.title}>
            <strong>{c.title}</strong> — {c.issuer} ({c.issued}){c.credentialId ? ` · ID: ${c.credentialId}` : ""}
          </li>
        ))}
      </ul>

      <h3>Honors &amp; Awards ({linkedin.honors.length})</h3>
      <ul>
        {linkedin.honors.map((h) => (
          <li key={h.title}>
            <strong>{h.title}</strong> — {h.issuer} ({h.date})
            <p>{h.description}</p>
          </li>
        ))}
      </ul>

      <h3>Test Scores ({linkedin.testScores.length})</h3>
      <ul>
        {linkedin.testScores.map((t) => (
          <li key={t.title}>
            <strong>{t.title}</strong>: {t.score} ({t.date}) — {t.description}
          </li>
        ))}
      </ul>

      <h3>Volunteering ({linkedin.volunteering.length})</h3>
      <ul>
        {linkedin.volunteering.map((v) => (
          <li key={`${v.org}-${v.role}`}>
            <strong>{v.role}</strong> — {v.org} ({v.time}) · {v.cause}
            {v.description && <p>{v.description}</p>}
          </li>
        ))}
      </ul>

      <h3>Organizations ({linkedin.organizations.length})</h3>
      <ul>
        {linkedin.organizations.map((o) => (
          <li key={o.name}>
            <strong>{o.name}</strong> — {o.role} ({o.time})
          </li>
        ))}
      </ul>

      <h3>Languages ({linkedin.languages.length})</h3>
      <ul className="tags">
        {linkedin.languages.map((l) => (
          <li key={l.name}>{l.name} — {l.proficiency}</li>
        ))}
      </ul>

      <h3>All LinkedIn Skills ({linkedin.skills.length})</h3>
      <ul className="tags">
        {linkedin.skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <h3>All LinkedIn Activity &amp; Posts ({linkedin.posts.length})</h3>
      <div>
        {linkedin.posts.map((post) => (
          <details key={post.index} style={{ marginBottom: 8, padding: "6px 10px", border: "1px solid var(--edge, #404040)", borderRadius: 6 }}>
            <summary style={{ cursor: "pointer", fontWeight: 600 }}>
              #{post.index} [{post.type.toUpperCase()}] {post.author} ({post.relativeDate})
            </summary>
            <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", fontSize: 12, marginTop: 8 }}>{post.rawText}</pre>
          </details>
        ))}
      </div>

      <h3>Let's Connect</h3>
      <p>Feel free to reach out to me via email or connect with me on social media.</p>
      <ul>
        <li>Email: <a className="link" href="mailto:sugeeth2007@gmail.com">sugeeth2007@gmail.com</a></li>
        <li>Phone: +91 8122654796</li>
        <li>GitHub: <a className="link" href="https://github.com/SugeethJSA" target="_blank" rel="noreferrer">SugeethJSA</a></li>
        <li>LinkedIn: <a className="link" href="https://www.linkedin.com/in/sugeethjsa" target="_blank" rel="noreferrer">linkedin.com/in/sugeethjsa</a></li>
        <li>Instagram: <a className="link" href="https://www.instagram.com/sugeethjsa" target="_blank" rel="noreferrer">@sugeethjsa</a></li>
        <li>RoutineHub: <a className="link" href="https://routinehub.co/user/Sugeeth" target="_blank" rel="noreferrer">routinehub.co/user/Sugeeth</a></li>
        <li>Reddit: <a className="link" href="https://www.reddit.com/user/sugeeth_jayaraj" target="_blank" rel="noreferrer">u/sugeeth_jayaraj</a></li>
        <li>MuseScore: <a className="link" href="https://musescore.com/hsag" target="_blank" rel="noreferrer">musescore.com/hsag</a></li>
        <li>Deepstash: <a className="link" href="https://dsta.sh/GXwoUjEjcamb5Xii8" target="_blank" rel="noreferrer">Deepstash</a></li>
      </ul>
    </article>
  );
}

/** Roles gathered under the org they belong to, in the order they appear. */
const clubs = Array.from(new Set(experience.map((e) => e.org))).map((org) => ({ org, roles: experience.filter((e) => e.org === org) }));

function Experience() {
  return (
    <article className="doc">
      {clubs.map(({ org, roles }) => (
        <section key={org}>
          <h2>{org}</h2>
          <ol className="route">
            {roles.map((e) => (
              <li key={e.id}>
                <span>{e.time}</span>
                <b>{e.role}</b>
                {e.notes.map((n) => (
                  <p key={n}>{n}</p>
                ))}
              </li>
            ))}
          </ol>
        </section>
      ))}
      <section>
        <h2>Education</h2>
        <p>{profile.education}</p>
      </section>
    </article>
  );
}

function Resume() {
  return (
    <div className="pdf">
      <div className="pdf__bar">
        <b>Sugeeth_Jayaraj_Resume.pdf</b>
        <a className="btn" href={profile.resume} download="Sugeeth_Jayaraj_Resume.pdf">
          <Download size={14} /> Download
        </a>
        <Ext href={profile.resume}>Open in a tab</Ext>
      </div>
      <iframe src={`${profile.resume}#toolbar=0`} title={`${profile.name}, résumé`} />
    </div>
  );
}

function Photos({ arg }: { arg?: string }) {
  const { open } = useOs();
  const i = arg ? Number(arg) : NaN;
  const photo = photos[i];
  if (photo) {
    const go = (d: number) => open("photos", String((i + d + photos.length) % photos.length));
    return (
      <figure
        className="viewer"
        tabIndex={-1}
        ref={(el) => {
          if (el && !el.contains(document.activeElement)) el.focus({ preventScroll: true });
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1);
          if (e.key === "ArrowRight") go(1);
          if (e.key === "Escape") open("photos", "");
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={photo.src} src={photo.src} alt={photo.alt} />
        <button type="button" aria-label="Previous photo" onClick={() => go(-1)}>
          <ChevronLeft size={22} />
        </button>
        <button type="button" aria-label="Next photo" onClick={() => go(1)}>
          <ChevronRight size={22} />
        </button>
        <figcaption>
          <button type="button" aria-label="All photos" title="All photos" onClick={() => open("photos", "")}>
            <Grid2x2 size={17} />
          </button>
          <span>{photo.caption}</span>
          <span>
            {i + 1} of {photos.length}
          </span>
        </figcaption>
      </figure>
    );
  }
  return (
    <ul className="photos">
      {photos.map((p, n) => (
        <li key={p.src}>
          <button type="button" onClick={() => open("photos", String(n))}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.alt} loading="lazy" />
            <span>{p.caption}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function Contact() {
  const { notify } = useOs();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      notify("contact", "Message sent", "I'll reply to the address you gave.");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="mail" onSubmit={submit}>
      <div className="mail__bar">
        <button type="submit" className="btn btn--solid" disabled={status === "sending"}>
          <Send size={14} /> {status === "sending" ? "Sending" : "Send"}
        </button>
        <span role="status">
          {status === "sent" && "Sent. I'll reply to the address you gave."}
          {status === "error" && (
            <>
              That didn&apos;t send. Please write to <a href={`mailto:${profile.email}`}>{profile.email}</a> instead.
            </>
          )}
        </span>
      </div>
      <div className="mail__line">
        <span>To</span>
        <a href={`mailto:${profile.email}`}>
          {profile.name} &lt;{profile.email}&gt;
        </a>
        <button
          type="button"
          className="btn btn--quiet"
          onClick={() =>
            navigator.clipboard.writeText(profile.email).then(
              () => {
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              },
              () => {},
            )
          }
        >
          <Copy size={14} /> {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <label className="mail__line">
        <span>From</span>
        <input type="email" required autoComplete="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <textarea required maxLength={5000} aria-label="Message" placeholder="Write your message" value={message} onChange={(e) => setMessage(e.target.value)} />
      <div className="mail__foot">
        Or find me on
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </form>
  );
}

/* ---------- assistant ---------- */

type Message = { role: "user" | "assistant"; content: string };
const QUESTIONS = ["What's his strongest project?", "What does poke-ai actually do?", "How do I get in touch with him?"];

function Assistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, busy, error]);

  const request = async (history: Message[]) => {
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && typeof data.reply === "string") setMessages([...history, { role: "assistant", content: data.reply }]);
      else setError(typeof data.error === "string" ? data.error : "The assistant couldn't answer just now.");
    } catch {
      setError("Couldn't reach the assistant. Check your connection.");
    } finally {
      setBusy(false);
    }
  };

  const ask = (text: string) => {
    const content = text.trim();
    if (!content || busy) return;
    const history: Message[] = [...messages, { role: "user", content }];
    setMessages(history);
    setInput("");
    void request(history);
  };

  return (
    <div className="chat">
      <div className="chat__list" ref={listRef} aria-live="polite">
        {messages.length === 0 && (
          <>
            <p>Ask about Sugeeth. (This chat needs an API route to be configured.)</p>
            {QUESTIONS.map((q) => (
              <button key={q} type="button" className="btn" onClick={() => ask(q)}>
                {q}
              </button>
            ))}
          </>
        )}
        {messages.map((m, i) => (
          <p key={i} className={`chat__msg chat__msg--${m.role}`}>
            {m.content}
          </p>
        ))}
        {busy && <p className="chat__msg chat__msg--assistant">Thinking . . .</p>}
        {error && (
          <p role="alert" className="chat__error">
            {error}{" "}
            <button type="button" className="btn" onClick={() => void request(messages)}>
              Try again
            </button>
          </p>
        )}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <input value={input} onChange={(e) => setInput(e.target.value)} aria-label="Your question" placeholder="Your question" maxLength={1000} />
        <button type="submit" className="btn btn--solid" disabled={busy || !input.trim()} aria-label="Send">
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}

/* ---------- play ---------- */

/** Cabinet screens, one character per pixel. */
const PIXELS: Record<string, string> = { g: "#5fdc80", G: "#b6f5c4", r: "#ff7043", y: "#ffd766", w: "#fff6e6", b: "#5fa9a6" };
const GAMES: [id: string, name: string, hint: string, screen: string[]][] = [
  ["snake", "Snake", "Arrow keys or WASD", ["............", "..ggggg.....", "..g...g...r.", "..g...ggG...", "..gg........", "............"]],
  ["pong", "Pong", "You against a wall", ["...........b", "...........b", "w.....y....b", "w..........b", "w..........b", "...........b"]],
  ["invaders", "Invaders", "Move, then space to shoot", ["..b.b..b.b..", "..bbb..bbb..", "..b.b..b.b..", ".....y......", "............", ".....r......"]],
  ["guess", "Guess", "A number from 1 to 100", ["....yyyy....", ".......y....", ".....yyy....", ".....y......", "............", ".....y......"]],
];
const ARCADE = demos.filter((d) => ["snake_ai", "tetris", "breakout", "convoy_gol", "wikirace", "solar_sandbox", "poke_ai", "os_plays"].includes(d.id));

function Games() {
  const { open } = useOs();
  return (
    <div className="doc">
      <h2>In the terminal</h2>
      <ul className="games">
        {GAMES.map(([id, name, hint, screen]) => (
          <li key={id}>
            <button type="button" onClick={() => open("terminal", id)}>
              <svg viewBox="0 0 12 6" shapeRendering="crispEdges" aria-hidden="true">
                {screen.flatMap((row, y) => Array.from(row).map((c, x) => PIXELS[c] && <rect key={`${x} ${y}`} x={x} y={y} width="1" height="1" fill={PIXELS[c]} />))}
              </svg>
              <b>{name}</b>
              <span>{hint}</span>
            </button>
          </li>
        ))}
      </ul>
      <h2>In the browser</h2>
      <ul className="games games--web">
        {ARCADE.map((d) => (
          <li key={d.id}>
            <button type="button" onClick={() => open("browser", d.id)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.image} alt="" loading="lazy" />
              <b>{d.title}</b>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- system ---------- */

const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
/** Only used on data fetched in the browser, so "now" is the visitor's. */
function ago(date: string) {
  const hours = Math.round((Date.parse(date) - Date.now()) / 3_600_000);
  return hours > -24 ? relative.format(hours, "hour") : relative.format(Math.round(hours / 24), "day");
}

type Day = { date: string; contributionCount: number };
type Calendar = { totalContributions: number; weeks: { contributionDays: Day[] }[] };

function GitHubActivity() {
  const [cal, setCal] = useState<Calendar | null>(null);
  const { items, loading } = useGitHubActivity(profile.handle, 10);

  useEffect(() => {
    let alive = true;
    fetch("/api/github-contributions")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: Calendar | null) => alive && setCal(d))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return (
    <article className="doc">
      {cal && (
        <>
          <h2>{cal.totalContributions.toLocaleString("en")} contributions in the last year</h2>
          <div className="heat" role="img" aria-label={`${cal.totalContributions} GitHub contributions in the last year`}>
            {cal.weeks.map((w, i) => (
              <div key={i}>
                {w.contributionDays.map((d) => (
                  <span key={d.date} data-level={[1, 3, 6, 10].filter((n) => d.contributionCount >= n).length} title={`${d.contributionCount} on ${d.date}`} />
                ))}
              </div>
            ))}
          </div>
        </>
      )}
      <h2>Lately on GitHub</h2>
      {loading && <p>Asking GitHub . . .</p>}
      {!loading && items.length === 0 && (
        <p>
          Nothing came back. <a href={profile.github} target="_blank" rel="noreferrer">See the profile on GitHub</a>.
        </p>
      )}
      <ol className="feed">
        {items.map((a) => (
          <li key={a.id}>
            <a href={a.url} target="_blank" rel="noreferrer">{a.repo.split("/")[1]}</a>
            <span>{a.message}</span>
            <time dateTime={a.date}>{ago(a.date)}</time>
          </li>
        ))}
      </ol>
    </article>
  );
}

function AboutSite() {
  const { info, open } = useOs();
  return (
    <article className="doc">
      <h2>About this site</h2>
      <p>
        It boots, it has a console and it has a desktop, because I spend a lot of my time in a terminal. All{" "}
        {projects.length} projects are in here, along with everything else a normal portfolio would have.
      </p>
      <h3>The rover</h3>
      <p>
        The face on the wallpaper is a nod to my{" "}
        <button type="button" className="link" onClick={() => open("projects", "rover")}>warehouse rover</button>, which learned to get around with
        reinforcement learning. Pick the Warehouse background in{" "}
        <button type="button" className="link" onClick={() => open("settings")}>Settings</button> to see it at work: it plans its route with a breadth-first search, and the lidar is
        ray-cast live. Left alone it carries boxes from the shelves to the loading bay. Click any bit of floor to send it there instead.
      </p>
      <h3>Credits</h3>
      <ul>
        <li>The boot-to-desktop idea comes from <a href="https://fahru.me" target="_blank" rel="noreferrer">fahru.me</a>, and the desktop is modelled on a macOS-style desktop with a KDE Plasma-style dock. It isn&apos;t made or endorsed by Canonical.</li>
        <li>Built with Next.js, React and TypeScript.</li>
        <li>Set in Noto Sans/Mono. The app icons are from <a href="https://github.com/vinceliuice/WhiteSur-icon-theme" target="_blank" rel="noreferrer">WhiteSur</a>, an online icon theme (<a href="https://creativecommons.org/licenses/gpl-3.0" target="_blank" rel="noreferrer">GPL-3.0</a>). The small button icons are Lucide.</li>
      </ul>
      <p>
        <Ext href="https://github.com/SugeethJSA/sugeethjsa.github.io">Source code</Ext> ·{" "}
        <a href="/llms.txt" target="_blank" rel="noreferrer">llms.txt</a> ·{" "}
        <a href="/llms-full.txt" target="_blank" rel="noreferrer">llms-full.txt</a>
      </p>
      {info.log.length > 0 && (
        <>
          <h3>Recent changes</h3>
          <dl>
            {info.log.map((c) => (
              <div key={c.hash}>
                <dt>{c.date}</dt>
                <dd>{c.subject}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </article>
  );
}

function NotFound() {
  const { close, open } = useOs();
  return (
    <div className="doc">
      <h2>That page doesn&apos;t exist</h2>
      <p>The link may be old or mistyped. Everything that does exist is on the desktop behind this window.</p>
      <div className="doc__links">
        <button type="button" className="btn btn--solid" onClick={() => { close("error"); open("projects"); }}>
          See the projects
        </button>
        <button type="button" className="btn" onClick={() => close("error")}>
          Close
        </button>
      </div>
    </div>
  );
}

/* ---------- registry, in desktop order ---------- */

function PageApp({ src, title }: { src: string; title: string }) {
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:'var(--page,#242424)'}}>
      <div style={{padding:'8px 12px',borderBottom:'1px solid var(--edge,#404040)',fontSize:12,color:'var(--text-2,#b8b8b8)',display:'flex',gap:8,alignItems:'center'}}>
        <span style={{fontWeight:600,color:'var(--text,#f2f2f2)'}}>{title}</span>
        <span style={{marginLeft:'auto'}}>{src}</span>
      </div>
      <iframe src={src} title={title} style={{flex:1,width:'100%',border:0,background:'#1d1d1d'}} />
    </div>
  );
}

export const apps: Record<AppId, AppDef> = {
  projects: { title: "Projects", size: [1040, 680], path: "/work", View: ({ arg }) => <ProjectsApp id={arg} /> },
  browser: { title: "Browser", size: [1120, 720], path: "/demos", View: ({ arg }) => <BrowserApp id={arg} /> },
  about: { title: "About Me", size: [720, 620], View: About },
  experience: { title: "Experience", size: [720, 620], View: Experience },
  resume: { title: "Résumé", size: [800, 680], View: Resume },
  photos: { title: "Photos", size: [860, 620], View: Photos },
  contact: { title: "Contact", size: [680, 500], View: Contact },
  terminal: { title: "Terminal", size: [780, 500], View: ({ arg }) => <Terminal key={arg ?? ""} start={arg} /> },
  assistant: { title: "Ask AI", size: [520, 580], View: Assistant },
  games: { title: "Games", size: [760, 640], View: Games },
  activity: { title: "GitHub Activity", size: [860, 520], View: GitHubActivity },
  editor: { title: "Text Editor", size: [720, 520], View: EditorApp },
  calculator: { title: "Calculator", size: [360, 560], View: CalculatorApp },
  monitor: { title: "System Monitor", size: [680, 560], View: MonitorApp },
  settings: { title: "Settings", size: [800, 660], View: SettingsApp },
  trash: { title: "Trash", size: [660, 380], View: TrashApp },
  blog: { title: "Blog", size: [1080, 700], path: "/blog", View: ({ arg }) => <BlogApp initialChannel="blog" initialSlug={arg} /> },
  docs: { title: "Docs", size: [1120, 720], path: "/docs", View: ({ arg }) => <DocsApp initialPath={arg} /> },
  stories: { title: "Stories", size: [1080, 700], path: "/stories", View: ({ arg }) => <BlogApp initialChannel="stories" initialSlug={arg} /> },
  achievements: { title: "Achievements", size: [1080, 700], path: "/achievements", View: AchievementsApp },
  site: { title: "About Site", size: [700, 620], path: "/changelog", View: AboutSite },
  error: { title: "404", size: [500, 270], View: NotFound },
};

export const appIds = (Object.keys(apps) as AppId[]).filter((id) => id !== "error");



