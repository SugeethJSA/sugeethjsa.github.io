import type { AppId } from "@/components/os/context";

/** Map an internal portfolio URL path to the corresponding OS app window and optional arg. */
export function resolveOsTarget(href: string): { app: AppId; arg?: string } | null {
  if (!href) return null;
  // Strip origin if pointing to same site or relative path
  let path = href.trim();
  if (/^https?:\/\//i.test(path)) {
    try {
      const u = new URL(path);
      if (u.hostname !== "sugeeth.dev" && u.hostname !== "sugeethjsa.com" && u.hostname !== "sugeethjsa.github.io" && (typeof window === "undefined" || u.origin !== window.location.origin)) {
        return null;
      }
      path = u.pathname;
    } catch {
      return null;
    }
  }
  if (!path.startsWith("/")) return null;
  const clean = path.split("#")[0].split("?")[0].replace(/\/+$/, "") || "/";

  if (clean === "/docs") return { app: "docs" };
  if (clean.startsWith("/docs/")) return { app: "docs", arg: clean.slice("/docs/".length) };
  if (clean === "/blog") return { app: "blog" };
  if (clean.startsWith("/blog/")) return { app: "blog", arg: clean.slice("/blog/".length) };
  if (clean === "/stories") return { app: "stories" };
  if (clean.startsWith("/stories/")) return { app: "stories", arg: clean.slice("/stories/".length) };
  if (clean === "/achievements") return { app: "achievements" };
  if (clean === "/personality") return { app: "personality" };
  if (clean === "/about") return { app: "about" };
  if (clean === "/projects" || clean === "/work") return { app: "projects" };
  if (clean === "/demos") return { app: "browser" };
  if (clean === "/contact") return { app: "contact" };
  if (clean === "/experience") return { app: "experience" };
  if (clean === "/resume" || clean === "/Profile.pdf") return { app: "resume" };
  if (clean === "/changelog") return { app: "site" };
  if (clean === "/content") return { app: "blog" };
  return null;
}
