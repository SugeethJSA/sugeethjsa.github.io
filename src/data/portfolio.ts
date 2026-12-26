import portfolioJson from "./portfolio.json";
import linkedinJson from "./linkedin.json";

export const linkedin = linkedinJson;

export type ProjectCategory =
  | "Development"
  | "Design"
  | "Initiatives"
  | "AI & Research";

export const projectCategories: ProjectCategory[] = [
  "Development",
  "AI & Research",
  "Design",
  "Initiatives",
];

export interface ArchitectureLayer {
  label: string;
  description: string;
  technologies?: string[];
}

export type Project = {
  id: string;
  repoName: string;
  title: string;
  category: ProjectCategory;
  featured?: boolean;
  signal: string;
  problem: string;
  architecture: string[];
  impact: string;
  technologies: string[];
  github: string;
  trashed?: boolean;
  demo?: string;
  image?: string;
  links?: { label: string; href: string }[];
  architectureLayers?: ArchitectureLayer[];
};

export type LogEntry = {
  year: string;
  label: string;
  detail: string;
  highlight?: string;
};

export type ExperienceEntry = {
  id: string;
  role: string;
  org: string;
  icon: "microsoft" | "linux" | "hackclub";
  time: string;
  notes: string[];
};

export type Profile = {
  name: string;
  handle: string;
  avatar: string;
  role: string;
  statement: string;
  bio: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  portfolio: string;
  resume: string;
  education: string;
  highlights: { label: string; value: string }[];
};

const p = portfolioJson as any;

export const profile: Profile = {
  name: p.profile.name,
  handle: "sugeethjsa",
  avatar: "/sugeeth.png",
  role: p.profile.role,
  statement: "I love to innovate and make cool new projects.",
  bio: p.profile.bio.join(" "),
  location: p.profile.location,
  email: "hello@sugeethjsa.com",
  github: "https://github.com/SugeethJSA",
  linkedin: "https://www.linkedin.com/in/sugeethjsa/",
  portfolio: "https://sugeethjsa.com",
  resume: p.profile.resumeUrl || "/Profile.pdf",
  education: "B.Tech ECM, Vellore Institute of Technology (Expected 2029)",
  highlights: [
    { label: "Projects", value: "10+" },
    { label: "Years building", value: "4+" },
    { label: "Focus", value: "Dev + Design" },
  ],
};

const categoryMap: Record<string, ProjectCategory> = {
  Development: "Development",
  Design: "Design",
  Initiatives: "Initiatives",
};

export const projects: Project[] = (p.projects as any[]).map((proj) => {
  const cat = proj.category === "Development" && /quantum|ml|machine learning|qiskit/i.test((proj.technologies||[]).join(" ") + " " + proj.title)
    ? "AI & Research"
    : (categoryMap[proj.category] || "Development");
  return {
    id: String(proj.id),
    repoName: proj.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    title: proj.title,
    category: cat,
    featured: !!proj.featured,
    signal: proj.description.length > 90 ? proj.description.slice(0, 87) + "..." : proj.description,
    problem: proj.description,
    architecture: proj.technologies || [],
    impact: proj.description,
    technologies: proj.technologies || [],
    github: proj.demo && proj.demo.includes("github.com") ? proj.demo : (proj.demo && proj.demo !== "#" ? proj.demo : "https://github.com/SugeethJSA"),
    demo: proj.demo && proj.demo !== "#" && !proj.demo.includes("github.com") ? proj.demo : undefined,
    image: proj.image || undefined,
  };
});

export const journey: LogEntry[] = [
  { year: "2015 - 2025", label: "Don Bosco School of Excellence", detail: "Built foundations in leadership, design, and making things. Co-founded student initiatives and newsletters.", highlight: "Foundations" },
  { year: "2023 - Present", label: "Project Troopers & community building", detail: "Co-founded Project Troopers to help students access notes; drafted governance and managed the knowledge base.", highlight: "Community" },
  { year: "2025 - Present", label: "VIT Chennai — B.Tech ECM", detail: "Electronics and Computer Engineering at VIT Chennai. Active across technical and creative clubs.", highlight: "VIT Chennai" },
  { year: "2026 - Present", label: "Amaze Continuity Projects & campus leadership", detail: "Co-founded Amaze Continuity Projects (AmazeCP) to ship practical, long-lived student and utility apps, while serving as Interim Lead of Development at VITSION and Senior Technical Consultant at 180DC VIT Chennai.", highlight: "Leadership" },
];

export const amazeInitiative = {
  name: "Amaze Continuity Projects",
  shortName: "AmazeCP",
  role: "Co-founder & Chairperson",
  website: "https://acp.amazecc.com",
  github: "https://github.com/AmazeContinuityProjects",
  summary:
    "A student- and builder-led community focused on making practical apps that genuinely make everyday life easier—and keeping them maintained instead of letting them die after a single hackathon weekend. Every Amaze product below lives under this umbrella.",
  timeline: [
    {
      year: "Early days",
      label: "From a UniCC fork to AmazeCC",
      detail: "Started by adapting UniCC for VIT Chennai students with reliable attendance tracking, timetables, Welford-based grade prediction, and an AI-extracted question bank—turning a single web app into a real everyday companion.",
    },
    {
      year: "Infrastructure",
      label: "Building the backbone",
      detail: "Split the growing platform into proper services: the original TypeScript Core API, a Cloudflare Hono Edge API, Amaze ID (OIDC SSO on Workers + D1), an edge cache, a Python CDN layer, and the AmazeCC Admin operations dashboard.",
    },
    {
      year: "Design & multi-platform",
      label: "AmazeUI, Mobile & Terminal clients",
      detail: "Created AmazeUI so sibling projects share one calm visual language. Expanded beyond the browser with a Kotlin Multiplatform / Jetpack Compose Android app, a visual redesign exploration, and a Go terminal client (AmazeCC TUI).",
    },
    {
      year: "2026 - Present",
      label: "Community hub & everyday utilities",
      detail: "Formalized Amaze Continuity Projects (acp.amazecc.com) and shipped tools for real campus pain points: AmazeCC Club Hub, the FFCS Club Leaderboard, Amaze Reg Desk (born out of Discover 2026 registration), AmazeSort, AmazeSwarm, AmazePDFTools, Cashew, ScanGo, and GoRobo.",
    },
  ] as LogEntry[],
};

export const skillClusters = [
  { label: "Development", description: "Web, scripting, and systems", modules: (p.skills.development || []).map((s:any)=>s.name) },
  { label: "Design & Media", description: "Visuals, motion, and storytelling", modules: (p.skills.design || []).map((s:any)=>s.name) },
  { label: "Leadership & Ops", description: "People, process, and automation", modules: (p.skills.leadership || []).map((s:any)=>s.name) },
];

const iconFor = (title: string): ExperienceEntry["icon"] => {
  const t = title.toLowerCase();
  if (t.includes("microsoft") || t.includes("vitsion") || t.includes("180")) return "microsoft";
  if (t.includes("linux") || t.includes("technical")) return "linux";
  return "hackclub";
};

export const experience: ExperienceEntry[] = (p.experience as any[]).map((e, i) => ({
  id: String(i + 1),
  role: e.title,
  org: e.company,
  icon: iconFor(e.title + " " + e.company),
  time: e.period,
  notes: [e.description],
}));
