"use client";

import { useSyncExternalStore } from "react";
import { getAccent, subscribeSettings } from "@/lib/settings";
import type { AppId } from "./context";

/** App icons. macOS-style icons sourced from the WhiteSur icon theme (online), with local PNG fallback. */
export function AppIcon({ id, size }: { id: AppId | "folder"; size: number }) {
  useSyncExternalStore(subscribeSettings, getAccent, () => "blue" as const);
  const iconId = id === "preview" ? "photos" : id;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="appicon" src={`/icons/${iconId}.svg`} width={size} height={size} alt="" draggable={false} onError={(e)=>{ const img=e.currentTarget; img.onerror=null; if(img.src.endsWith('.svg')) img.src=`/icons/${iconId}.png`; }} />;
}
