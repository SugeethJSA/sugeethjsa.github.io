import type { AppId } from "@/components/os/context";

export type OsTarget = { app: AppId; arg?: string };

const STATIC_ROUTES: Record<string, OsTarget> = {
  "/about": { app: "about" },
  "/experience": { app: "experience" },
  "/resume": { app: "resume" },
  "/Profile.pdf": { app: "resume" },
  "/achievements": { app: "achievements" },
  "/personality": { app: "personality" },
  "/contact": { app: "contact" },
  "/photos": { app: "photos" },
  "/terminal": { app: "terminal" },
  "/settings": { app: "settings" },
  "/monitor": { app: "monitor" },
  "/calculator": { app: "calculator" },
  "/editor": { app: "editor" },
  "/games": { app: "games" },
  "/assistant": { app: "assistant" },
  "/activity": { app: "activity" },
  "/trash": { app: "trash" },
  "/changelog": { app: "site" },
  "/site": { app: "site" },
  "/projects": { app: "projects" },
  "/work": { app: "projects" },
  "/initiatives": { app: "projects", arg: "initiatives" },
  "/demos": { app: "browser" },
  "/browser": { app: "browser" },
  "/docs": { app: "docs" },
  "/blog": { app: "blog" },
  "/news": { app: "blog" },
  "/content": { app: "blog" },
  "/stories": { app: "stories" },
  "/linkedin": { app: "blog", arg: "channel:linkedin" },
};

/** Map any internal portfolio URL path to the corresponding OS app window and optional arg. */
export function resolveOsTarget(href: string): OsTarget | null {
  if (!href) return null;
  let path = href.trim();
  if (/^https?:\/\//i.test(path)) {
    try {
      const u = new URL(path);
      if (
        u.hostname !== "sugeeth.dev" &&
        u.hostname !== "sugeethjsa.com" &&
        u.hostname !== "sugeethjsa.github.io" &&
        (typeof window === "undefined" || u.origin !== window.location.origin)
      ) {
        return null;
      }
      path = u.pathname;
    } catch {
      return null;
    }
  }
  if (!path.startsWith("/")) return null;
  const clean = path.split("#")[0].split("?")[0].replace(/\/+$/, "") || "/";

  if (clean in STATIC_ROUTES) return STATIC_ROUTES[clean];

  if (clean.startsWith("/docs/")) return { app: "docs", arg: decodeURIComponent(clean.slice("/docs/".length)) };
  if (clean.startsWith("/blog/")) {
    const slug = decodeURIComponent(clean.slice("/blog/".length));
    return { app: "blog", arg: slug };
  }
  if (clean.startsWith("/news/")) {
    const slug = decodeURIComponent(clean.slice("/news/".length));
    return { app: "blog", arg: slug };
  }
  if (clean.startsWith("/stories/")) {
    const slug = decodeURIComponent(clean.slice("/stories/".length));
    return { app: "stories", arg: slug };
  }
  if (clean.startsWith("/linkedin/")) {
    const idx = decodeURIComponent(clean.slice("/linkedin/".length));
    if (idx.startsWith("linkedin-")) return { app: "blog", arg: idx };
    return { app: "blog", arg: `linkedin-${idx}` };
  }
  if (clean.startsWith("/work/")) {
    return { app: "projects", arg: decodeURIComponent(clean.slice("/work/".length)) };
  }
  if (clean.startsWith("/projects/")) {
    const seg = decodeURIComponent(clean.slice("/projects/".length));
    if (seg.toLowerCase() === "initiatives") return { app: "projects", arg: "initiatives" };
    return { app: "projects", arg: seg };
  }
  if (clean.startsWith("/initiatives/")) {
    return { app: "projects", arg: `init:${decodeURIComponent(clean.slice("/initiatives/".length))}` };
  }
  if (clean.startsWith("/demos/")) {
    return { app: "browser", arg: decodeURIComponent(clean.slice("/demos/".length)) };
  }
  if (clean.startsWith("/photos/")) {
    return { app: "photos", arg: decodeURIComponent(clean.slice("/photos/".length)) };
  }

  return null;
}

/** Build the canonical shareable URL path for an open OS app window and its current arg. */
export function buildOsPath(app: AppId, arg?: string): string {
  switch (app) {
    case "about":
      return "/about";
    case "experience":
      return "/experience";
    case "resume":
      return "/resume";
    case "achievements":
      return "/achievements";
    case "personality":
      return "/personality";
    case "contact":
      return "/contact";
    case "photos":
      return arg ? `/photos/${encodeURIComponent(arg)}` : "/photos";
    case "terminal":
      return "/terminal";
    case "settings":
      return "/settings";
    case "monitor":
      return "/monitor";
    case "calculator":
      return "/calculator";
    case "editor":
      return "/editor";
    case "games":
      return "/games";
    case "assistant":
      return "/assistant";
    case "activity":
      return "/activity";
    case "trash":
      return "/trash";
    case "site":
      return "/changelog";
    case "browser":
      return arg ? `/demos/${encodeURIComponent(arg)}` : "/demos";
    case "docs":
      return arg ? `/docs/${arg.split("/").map(encodeURIComponent).join("/")}` : "/docs";
    case "stories":
      return arg ? `/stories/${encodeURIComponent(arg)}` : "/stories";
    case "blog":
      if (!arg) return "/blog";
      if (arg === "channel:linkedin") return "/linkedin";
      if (arg === "channel:stories") return "/stories";
      if (arg === "channel:blog") return "/blog";
      if (arg.startsWith("linkedin-")) return `/linkedin/${encodeURIComponent(arg.slice("linkedin-".length))}`;
      return `/blog/${encodeURIComponent(arg)}`;
    case "projects":
      if (!arg) return "/projects";
      if (arg.toLowerCase() === "initiatives") return "/initiatives";
      if (arg.startsWith("init:")) return `/initiatives/${encodeURIComponent(arg.slice(5))}`;
      if (arg.startsWith("folder:")) return "/projects";
      return `/work/${encodeURIComponent(arg)}`;
    default:
      return "/";
  }
}
