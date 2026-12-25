import { getAutohide, getDock } from "@/lib/settings";
import type { Rect } from "./Window";

/** Height of the top bar and thickness of the dock; os.css has the same numbers. */
export const BAR = 32;
export const DOCK = 86; /* matches --dock-b on the bottom */
export const DOCK_LEFT = 84; /* matches --dock when the dock is on the left */
export const WORKSPACES = 3;
export const isSmall = () => window.innerWidth <= 720;

/** The part of the screen windows may use. */
export function workArea(): Rect {
  const side = getDock();
  const left = side === "left" && !(isSmall() || getAutohide()) ? DOCK_LEFT : 0;
  const bottom = side === "bottom" && !(isSmall() || getAutohide()) ? DOCK : 0;
  return { x: left, y: BAR, w: window.innerWidth - left, h: window.innerHeight - BAR - bottom };
}
