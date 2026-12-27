import type { LogEntry } from "./portfolio";

export type InitiativeKind = "organisation" | "community" | "event";

export type InitiativeMeta = {
  label: string;
  plural: string;
  color: string;
  bg: string;
};

export const initiativeKinds: Record<InitiativeKind, InitiativeMeta> = {
  organisation: {
    label: "Organisation",
    plural: "Organisations",
    color: "#3daee9",
    bg: "rgba(61, 174, 233, 0.14)",
  },
  community: {
    label: "Student Community",
    plural: "Student Communities",
    color: "#27ae60",
    bg: "rgba(39, 174, 96, 0.14)",
  },
  event: {
    label: "Event",
    plural: "Events",
    color: "#e67e22",
    bg: "rgba(230, 126, 34, 0.15)",
  },
};

export type Initiative = {
  id: string;
  name: string;
  kind: InitiativeKind;
  period: string;
  role: string;
  summary: string;
  timeline: LogEntry[];
  /** Matching project IDs from src/data/portfolio.json */
  projectIds?: string[];
  links?: { label: string; href: string }[];
  postSlugs?: string[];
};

export const initiatives: Initiative[] = [
  /* ---------- Organisations & Companies (Blue #3daee9) ---------- */
  {
    id: "amaze-cp",
    name: "Amaze Continuity Projects",
    kind: "organisation",
    period: "May 2026 – Present",
    role: "Co-founder & Chairperson · Lead Maintainer",
    summary:
      "A student- and builder-led community focused on making practical apps that genuinely make everyday life easier—and keeping them maintained instead of letting them fade after a single hackathon weekend. Every Amaze product lives inside this folder.",
    projectIds: ["1", "2", "4", "13", "19", "28", "51", "52", "53", "54", "55", "57", "60", "61", "71", "72", "73", "74", "75", "81", "82"],
    links: [
      { label: "acp.amazecc.com", href: "https://acp.amazecc.com" },
      { label: "amazecc.com", href: "https://amazecc.com" },
      { label: "GitHub org", href: "https://github.com/AmazeContinuityProjects" },
    ],
    timeline: [
      {
        year: "Early days",
        label: "From a UniCC fork to AmazeCC",
        detail:
          "Started by adapting UniCC for VIT Chennai students with attendance tracking, timetables, Welford-based grade prediction, and an AI-extracted question bank—turning a single web app into a real everyday companion.",
      },
      {
        year: "Infrastructure",
        label: "Building the backbone",
        detail:
          "Split the growing platform into proper services: the TypeScript Core API, Cloudflare Hono Edge API, Amaze ID (OIDC SSO on Workers + D1), edge caching, a Python CDN layer, and the AmazeCC Admin dashboard.",
      },
      {
        year: "Multi-platform",
        label: "AmazeUI, Mobile & Terminal clients",
        detail:
          "Created AmazeUI for a shared visual language, then expanded with a Kotlin Multiplatform / Jetpack Compose Android app, a redesign exploration, and a Go terminal client (AmazeCC TUI).",
      },
      {
        year: "May 2026 – Present",
        label: "Lead Maintainer & Chairperson",
        detail:
          "Formalized Amaze Continuity Projects and shipped everyday tools including AmazeCC Club Hub, FFCS Club Leaderboard, Amaze Reg Desk (built after Discover 2026), AmazeSort, AmazeSwarm, AmazePDFTools, Cashew, and ScanGo.",
      },
    ],
  },
  {
    id: "gorobo",
    name: "goRobo",
    kind: "organisation",
    period: "Sep 2026 – Present",
    role: "Co-Founder",
    summary:
      "A student-founded robotics venture focused on building accessible hardware-software robotics systems and practical control tooling.",
    projectIds: ["77"],
    links: [{ label: "GitHub repo", href: "https://github.com/AmazeContinuityProjects/GoRobo" }],
    timeline: [
      {
        year: "Sep 2026 – Present",
        label: "Co-Founder",
        detail: "Launched goRobo to explore robotics product development, software architecture, and rapid prototyping.",
      },
    ],
  },
  {
    id: "project-troopers",
    name: "Project Troopers",
    kind: "organisation",
    period: "Jun 2023 – Oct 2026",
    role: "Co-Founder & Advisor to the Board",
    summary:
      "A student-founded initiative started in school to help classmates share structured notes and knowledge. Grew into a multi-department organisation with formal governance, elections, and dedicated IT operations.",
    timeline: [
      { year: "Jun 2023 – Mar 2024", label: "Sherpa & Co-Founder", detail: "Co-founded Project Troopers and helped onboard early members while organizing shared study resources." },
      { year: "Feb 2024 – Apr 2025", label: "Collaborator In-Charge", detail: "Coordinated external and internal collaborators; later served in an executive appointment overseeing contributor workflows." },
      { year: "Apr 2024 – Jul 2026", label: "Troopers Election Committee", detail: "Headed the election committee (liaising directly to the Board) and later supported it as Assistant Head." },
      { year: "Jun 2023 – Jul 2026", label: "Department Manager, IT Operations", detail: "Managed the platform infrastructure, knowledge base, and operational tooling supporting the community." },
      { year: "Oct 2026", label: "Advisor to the Board", detail: "Transitioned to advising the board on governance and continuity." },
    ],
  },
  {
    id: "medxai",
    name: "MEDxAI Innovations",
    kind: "organisation",
    period: "Jul 2026 – Sep 2026",
    role: "Technical & Research Intern",
    summary: "Industry internship focused on technical research and applied AI engineering in the healthcare domain.",
    timeline: [
      { year: "Jul 2026 – Sep 2026", label: "Technical and Research Intern", detail: "Contributed to research workflows, technical prototyping, and product exploration at MEDxAI Innovations Private Limited." },
    ],
  },
  {
    id: "hsag",
    name: "HSAG Ingeniousity",
    kind: "organisation",
    period: "Aug 2021 – Jul 2023",
    role: "Founder",
    summary: "An early independent creative and technical studio project exploring software, design, music, and digital publishing.",
    timeline: [
      { year: "Aug 2021 – Jul 2023", label: "Founder", detail: "Ran HSAG Ingeniousity for two years—drafting policies, shipping experimental projects, and learning how to build and run a team from scratch." },
    ],
  },
  {
    id: "jugzards",
    name: "Jugzards",
    kind: "organisation",
    period: "Feb 2023 – Jan 2025",
    role: "Co-Founder & Transfer Negotiator",
    summary: "A student-run collaborative group where I co-founded operations and handled transfer negotiations and coordination.",
    timeline: [
      { year: "Feb 2023 – Jan 2025", label: "Transfer Negotiator & Co-Founder", detail: "Co-built the group and managed cross-team transfers, agreements, and member coordination." },
    ],
  },
  {
    id: "agnboc",
    name: "AGNBOC",
    kind: "organisation",
    period: "Aug 2017 – Mar 2022",
    role: "Co-Founder",
    summary: "All Good No Bad Organisation Club — a long-running school-era friend-founded club that sparked an early habit of organizing people and ideas.",
    timeline: [
      { year: "Aug 2017 – Mar 2022", label: "Co-Founder", detail: "Co-led club activities for nearly five years across school." },
    ],
  },
  {
    id: "flash-4-friends",
    name: "Flash 4 Friends",
    kind: "organisation",
    period: "Apr 2020 – Sep 2020",
    role: "Founding Member & Content Strategist",
    summary: "A lockdown-era content initiative built to keep friends connected through creative media, closing coordination, and planned programming.",
    timeline: [
      { year: "Apr 2020 – Sep 2020", label: "Founding Member, Content Strategist & Closing Coordinator", detail: "Shaped content strategy and coordinated final wrapping across contributors." },
    ],
  },

  /* ---------- Student Communities & Cohorts (Green #27ae60) ---------- */
  {
    id: "180dc",
    name: "180 Degrees Consulting VIT Chennai",
    kind: "community",
    period: "Sep 2025 – Present",
    role: "AI/ML Lead · Senior Technical Consultant",
    summary: "Student-led consulting branch delivering real technical and AI/ML solutions for non-profits and social-impact organizations.",
    timeline: [
      { year: "Sep 2025 – Feb 2026", label: "Junior Technical Consultant", detail: "Joined the technical consulting track and contributed to client delivery." },
      { year: "Feb 2026 – Aug 2026", label: "Senior Technical Consultant", detail: "Stepped into senior delivery ownership across technical engagements." },
      { year: "Aug 2026 – Sep 2026", label: "DevOps Lead", detail: "Led DevOps workflows, deployment pipelines, and reliability practices." },
      { year: "Sep 2026 – Present", label: "AI/ML Lead, Senior Technical Consultant", detail: "Leading AI/ML technical strategy and mentoring consultants across projects." },
    ],
  },
  {
    id: "toastmasters",
    name: "Toastmasters (TMI VIT & Area F4)",
    kind: "community",
    period: "Sep 2025 – Present",
    role: "Co-Asst Area Director · FFCS Head · Board Member",
    summary: "Public speaking and leadership community spanning Sophrosyne Toastmasters VIT and Area F4 in Toastmasters International.",
    projectIds: ["26"],
    postSlugs: ["linkedin-10", "linkedin-14", "linkedin-18", "linkedin-20", "linkedin-24", "linkedin-26", "linkedin-36"],
    timeline: [
      { year: "Sep 2025 – Present", label: "Member, Sophrosyne Toastmasters VIT", detail: "Completed pathways including Persuasive Influence Level 3 while actively speaking and evaluating." },
      { year: "Jan 2026 – Jun 2026", label: "Club Treasurer & Leadership Committee", detail: "Managed club finances as Treasurer and supported meeting quality on the Leadership Committee." },
      { year: "Aug 2026 – Present", label: "Board Member & FFCS Program Head", detail: "Serving on the club board and heading the FFCS program." },
      { year: "Sep 2026 – Present", label: "Co-Asst Area Director for Program Quality (Area F4)", detail: "Supporting program quality across clubs in Area F4 of Toastmasters International." },
    ],
  },
  {
    id: "vit-ecm",
    name: "VIT Chennai — ECM Cohort",
    kind: "community",
    period: "Sep 2026 – Present",
    role: "Program Representative, B.Tech ECM",
    summary: "Representing the Electronics and Computer Engineering (ECM) batch at VIT Chennai—bridging students and faculty on academics, feedback, and coordination.",
    timeline: [
      { year: "Sep 2026 – Present", label: "Program Representative, ECM", detail: "Elected representative coordinating communications and student feedback across the ECM'29 cohort." },
    ],
  },
  {
    id: "cyscom",
    name: "CYSCOM VIT Chennai",
    kind: "community",
    period: "Apr 2026 – Sep 2026",
    role: "Development Department Lead",
    summary: "VIT Chennai's cybersecurity community where I led the development department and helped deliver flagship campus events like CyberConverge 2026.",
    postSlugs: ["linkedin-2", "linkedin-6"],
    timeline: [
      { year: "Apr 2026 – Sep 2026", label: "Development Department Lead", detail: "Guided web and tooling work for the club and supported major cybersecurity events on campus." },
    ],
  },
  {
    id: "hackclub",
    name: "HackClub VIT Chennai",
    kind: "community",
    period: "Sep 2025 – Present",
    role: "Member, AI/ML Department",
    summary: "A hands-on builder community where makers ship experiments, hackathons, and open projects together.",
    postSlugs: ["linkedin-35"],
    timeline: [
      { year: "Sep 2025 – Present", label: "Member, AI/ML Department", detail: "Collaborated with peers across AI/ML projects and campus hackathon initiatives." },
    ],
  },
  {
    id: "vit-tech-clubs",
    name: "VIT Technical & Open Source Clubs",
    kind: "community",
    period: "Sep 2025 – Present",
    role: "Open Source, Cloud, Robotics & Linux",
    summary: "Technical departments I participated in across VIT Chennai—learning systems, cloud, open source, and robotics alongside peers.",
    timeline: [
      { year: "Sep 2025 – Present", label: "Open Source Programming Club VITC", detail: "Member of the Open Source Department contributing to collaborative software work." },
      { year: "Feb 2026 – Present", label: "AWS Cloud Club VIT Chennai", detail: "Member of the AI-ML Department exploring cloud-backed machine learning." },
      { year: "Sep 2025 – Sep 2026", label: "IEEE RAS VIT Chennai Student Chapter", detail: "Member of the Projects and WebDev departments." },
      { year: "Oct 2025 – Sep 2026", label: "Linux Club VIT Chennai", detail: "Member across Technical and Management departments." },
    ],
  },
  {
    id: "vit-creative-clubs",
    name: "Campus Media, Music & VITSION",
    kind: "community",
    period: "Oct 2025 – Present",
    role: "RJ · Design · Keys · Marketing",
    summary: "The creative side of campus life: radio, graphic design, keyboard performance, social media, and marketing.",
    timeline: [
      { year: "Oct 2025 – Present", label: "Voice-IT Club", detail: "Member of both the RJ English Department and the Design Department." },
      { year: "Oct 2025 – Nov 2026", label: "Music Club VITCC", detail: "Core member of the Keys Department and member of the Social Media Department." },
      { year: "Feb 2026 – Sep 2026", label: "VITSION", detail: "Member of the Marketing Department supporting campus outreach and campaigns." },
    ],
  },
  {
    id: "don-bosco-initiatives",
    name: "Don Bosco School Initiatives",
    kind: "community",
    period: "Jun 2018 – May 2025",
    role: "Editor · Design Head · Cyber Club · Advisor",
    summary: "School-era publications, design series, and clubs at Don Bosco School of Excellence (Egmore) that shaped how I communicate and lead.",
    timeline: [
      { year: "Jun 2018 – Jul 2018", label: "The DBXpress Sharks", detail: "Co-founder and Co-editor of a student-run newsletter." },
      { year: "Sep 2023 – Oct 2023", label: "Word of Day Dynamic Wallpaper", detail: "Designed daily vocabulary wallpapers for the school community." },
      { year: "Sep 2023 – Jan 2025", label: "The Corridor Initiative", detail: "Served as Co-Editor & Head of Design, then stayed on as Advisor to the new committee." },
      { year: "Aug 2023 – May 2025", label: "Cyber Club — DBX Egmore", detail: "Active as Netizen, Cybernaut, and Graphic Designer." },
    ],
  },

  /* ---------- Events Helped Run (Warm Amber #e67e22) ---------- */
  {
    id: "vmedithon",
    name: "VMedithon",
    kind: "event",
    period: "Sep 2026 – Oct 2026",
    role: "Student Coordinator & Executive Head",
    summary: "Helped lead planning, coordination, and execution for VMedithon—one of the flagship health-tech innovation events at VIT Chennai.",
    links: [{ label: "vmedithon.co.in", href: "https://vmedithon.co.in" }],
    timeline: [
      { year: "Sep 2026 – Oct 2026", label: "Student Coordinator & Executive Head", detail: "Oversaw operational coordination, teams, and event execution." },
    ],
  },
  {
    id: "cyberconverge-2026",
    name: "CyberConverge 2026",
    kind: "event",
    period: "2026",
    role: "Panel Discussion Anchor (On-Spot)",
    summary: "Cybersecurity event hosted by CYSCOM VIT Chennai at VOC Auditorium. Stepped in on the spot to anchor the industry panel discussion.",
    postSlugs: ["linkedin-2"],
    timeline: [
      { year: "2026", label: "VOC Auditorium, VIT Chennai", detail: "Anchored the live panel featuring industry leaders Sridevi P (CISSP), Balakrishnan J., and Guru Ramasamy." },
    ],
  },
  {
    id: "ciphercase-2026",
    name: "CipherCase 2026",
    kind: "event",
    period: "Aug 31 – Sep 1, 2026",
    role: "Organising Committee Member",
    summary: "Overnight campus event where I joined the organising committee to keep logistics running through the night.",
    postSlugs: ["linkedin-6"],
    timeline: [
      { year: "Aug 31 – Sep 1, 2026", label: "Overnight Organising Committee", detail: "Supported event operations overnight alongside the CYSCOM organising team." },
    ],
  },
  {
    id: "i2x",
    name: "I2X",
    kind: "event",
    period: "Jan 2026 – Feb 2026",
    role: "Student Coordinator",
    summary: "Served as Student Coordinator helping organize and run the I2X campus event.",
    timeline: [
      { year: "Jan 2026 – Feb 2026", label: "Student Coordinator", detail: "Coordinated volunteers, schedules, and participant experience." },
    ],
  },
  {
    id: "v-vortex",
    name: "V-Vortex 2026",
    kind: "event",
    period: "Dec 2025 – Jan 2026",
    role: "Student Coordinator",
    summary: "My first time conducting a campus event as Student Coordinator—working with seniors to bring V-Vortex 2026 to life.",
    postSlugs: ["linkedin-30", "linkedin-31", "linkedin-34"],
    timeline: [
      { year: "Dec 2025 – Jan 2026", label: "Student Coordinator", detail: "Helped manage social outreach, preparation, and on-ground execution for V-Vortex 2026." },
    ],
  },
  {
    id: "toastmasters-events",
    name: "Division F & Club Contests",
    kind: "event",
    period: "2026",
    role: "Program Chair & Contest Support",
    summary: "Toastmasters conferences, officer training programs, and club speech contests helped run across VIT and Division F.",
    postSlugs: ["linkedin-10", "linkedin-14", "linkedin-18"],
    timeline: [
      { year: "2026", label: "Program Chair, Officer Training", detail: "Led program coordination for the Toastmasters officer training session." },
      { year: "2026", label: "Evaluation & Humorous Speech Contests", detail: "Helped conduct Sophrosyne Toastmasters club contests and participated in the Division F conference." },
    ],
  },
  {
    id: "house-of-open-source",
    name: "House of Open Source",
    kind: "event",
    period: "2026",
    role: "Invited Speaker",
    summary: "Invited to speak at the House of Open Source event—sharing practical insights from shipping real open-source and student-led software.",
    postSlugs: ["linkedin-7"],
    timeline: [
      { year: "2026", label: "Invited Speaker", detail: "Delivered a talk on building, maintaining, and collaborating on open-source projects." },
    ],
  },
];
