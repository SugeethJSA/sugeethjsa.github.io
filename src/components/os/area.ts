import { getAutohide, getDock } from "@/lib/settings";
import type { Rect } from "./Window";

/** Height of the top bar (0 on Fedora KDE Plasma) and thickness of the bottom panel; os.css has the same numbers. */
export const BAR = 0;
export const DOCK = 52; /* matches Fedora KDE Plasma bottom panel height */
export const DOCK_LEFT = 64; /* matches --dock when the panel is on the left */
export const WORKSPACES = 3;
export const isSmall = () => window.innerWidth <= 720;

/** The part of the screen windows may use. */
export function workArea(): Rect {
  const side = getDock();
  const left = side === "left" && !(isSmall() || getAutohide()) ? DOCK_LEFT : 0;
  const bottom = side === "bottom" && !(isSmall() || getAutohide()) ? DOCK : 0;
  return { x: left, y: BAR, w: window.innerWidth - left, h: window.innerHeight - BAR - bottom };
}
