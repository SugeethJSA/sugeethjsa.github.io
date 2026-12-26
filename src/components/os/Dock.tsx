"use client";

import { BatteryCharging, BatteryMedium, ChevronUp, Wifi, WifiOff } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { getPins, saveSettings, subscribeSettings } from "@/lib/settings";
import { appIds, apps } from "./apps";
import { WORKSPACES } from "./area";
import { useOs, type AppId, type Notice } from "./context";
import { AppIcon } from "./icons";
import { Clock, onlineChange, SystemMenu, useBattery, type Popup } from "./Panel";
import { BreezeCloseIcon, BreezeMaxIcon, BreezeMinIcon } from "./Window";
import type { Win } from "./Window";

const DEFAULT_PINS: AppId[] = ["projects", "browser", "about", "experience", "achievements", "blog", "docs", "resume", "contact", "terminal", "trash"];

export type ActiveDockWin = {
  app: AppId;
  title: string;
  max?: boolean;
};

/** Official Fedora logo mark (clean single-path vector for Kickoff launcher). */
function FedoraLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="#51a2da" />
      <path
        d="M14.6 7.4c-1.5 0-2.7 1.2-2.7 2.7v2H9.6a2.3 2.3 0 1 0 2.3 2.3v-1h2.4a.8.8 0 0 0 0-1.6h-2.4v-1.7a1.1 1.1 0 1 1 2.2 0 .8.8 0 0 0 1.6 0c0-1.5-1.2-2.7-2.7-2.7h1.6Zm-5 8.1a.7.7 0 1 1 0-1.4h.7v.7a.7.7 0 0 1-.7.7Z"
        fill="#ffffff"
      />
    </svg>
  );
}

/** 1:1 Fedora KDE Plasma 6 bottom panel: Kickoff launcher, pager,
 * icons-only task manager, flat active window title/controls when maximized,
 * system tray, two-line digital clock, and Peek at Desktop. */
export function Dock({
  wins,
  activeApp,
  activeWin,
  appsOpen,
  ws,
  onWorkspace,
  notices,
  onDismiss,
  popup,
  setPopup,
  onPick,
  onApps,
  onMinimise,
  onToggleMax,
  onClose,
  onShowDesktop,
}: {
  wins: Win[];
  activeApp?: AppId;
  activeWin?: ActiveDockWin;
  appsOpen: boolean;
  ws: number;
  onWorkspace: (ws: number) => void;
  notices: Notice[];
  onDismiss: (id?: number) => void;
  popup: Popup;
  setPopup: (p: Popup) => void;
  onPick: (app: AppId) => void;
  onApps: () => void;
  onMinimise?: () => void;
  onToggleMax?: () => void;
  onClose?: () => void;
  onShowDesktop?: () => void;
}) {
  const os = useOs();
  const ref = useRef<HTMLElement>(null);
  const online = useSyncExternalStore(onlineChange, () => navigator.onLine, () => true);
  const battery = useBattery();
  const saved = useSyncExternalStore(subscribeSettings, getPins, () => null);
  const pinned = saved === null ? DEFAULT_PINS : saved.split(",").filter((id): id is AppId => (appIds as string[]).includes(id));
  const pin = (id: AppId, on: boolean) => saveSettings({ pins: (on ? [...pinned, id] : pinned.filter((p) => p !== id)).join(",") });
  const extra = wins.map((w) => w.app).filter((id) => !pinned.includes(id) && id !== "error");
  const toggle = (p: Popup) => setPopup(popup === p ? null : p);

  useEffect(() => {
    if (!popup) return;
    const outside = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setPopup(null);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPopup(null);
    };
    function close() {
      setPopup(null);
    }
    window.addEventListener("pointerdown", outside, true);
    window.addEventListener("keydown", esc);
    window.addEventListener("blur", close);
    return () => {
      window.removeEventListener("pointerdown", outside, true);
      window.removeEventListener("keydown", esc);
      window.removeEventListener("blur", close);
    };
  }, [popup, setPopup]);

  const item = (id: AppId) => (
    <li key={id}>
      <button
        type="button"
        data-dock={id}
        onContextMenu={(e) =>
          os.menu(e, [
            { label: wins.some((w) => w.app === id) ? "Show" : "Open", run: () => os.open(id) },
            pinned.includes(id) ? { label: "Unpin", run: () => pin(id, false) } : { label: "Pin to Task Manager", run: () => pin(id, true) },
            null,
            { label: "Quit", run: () => os.close(id), off: !wins.some((w) => w.app === id) },
          ])
        }
        aria-label={apps[id].title}
        data-running={wins.some((w) => w.app === id) || undefined}
        data-active={id === activeApp || undefined}
        onClick={() => onPick(id)}
      >
        <AppIcon id={id} size={32} />
      </button>
      <span className="dock__tip" aria-hidden="true">{apps[id].title}</span>
    </li>
  );

  const defloated = !!activeWin?.max;

  return (
    <nav
      ref={ref}
      className="dock dock--fedora"
      aria-label="Fedora KDE Plasma Panel"
      data-defloated={defloated || undefined}
      style={{ "--n": Math.max(12, pinned.length + extra.length + 1) } as React.CSSProperties}
    >
      <div className="dock__launcher">
        <button type="button" className="dock__apps" aria-label="Application Launcher" aria-pressed={appsOpen} onClick={onApps}>
          <FedoraLogo />
        </button>
        <span className="dock__tip" aria-hidden="true">Application Launcher</span>
      </div>

      <button
        type="button"
        className="plasma-pager"
        aria-label="Switch virtual desktop"
        title="Virtual Desktops (Ctrl Alt ←/→)"
        onClick={() => onWorkspace((ws + 1) % WORKSPACES)}
        onWheel={(e) => onWorkspace(ws + Math.sign(e.deltaY))}
      >
        {Array.from({ length: WORKSPACES }, (_, i) => (
          <i key={i} data-on={i === ws || undefined} />
        ))}
      </button>

      <ul className="dock__tasks">
        {pinned.map(item)}
        {extra.length > 0 && <li className="dock__rule" aria-hidden="true" />}
        {extra.map(item)}
      </ul>

      {defloated && activeWin && (
        <div className="dock__titlebar-flat" aria-label={`Active window: ${activeWin.title}`}>
          <AppIcon id={activeWin.app} size={16} />
          <span className="dock__win-title">{activeWin.title}</span>
          <div className="dock__win-ctls">
            <button type="button" className="breeze-ctl breeze-ctl--min" aria-label={`Minimise ${activeWin.title}`} title="Minimise" onClick={onMinimise}>
              <BreezeMinIcon />
            </button>
            <button type="button" className="breeze-ctl breeze-ctl--max" aria-label={`Restore ${activeWin.title}`} title="Restore" onClick={onToggleMax}>
              <BreezeMaxIcon max />
            </button>
            <button type="button" className="breeze-ctl breeze-ctl--close" aria-label={`Close ${activeWin.title}`} title="Close" onClick={onClose}>
              <BreezeCloseIcon />
            </button>
          </div>
        </div>
      )}

      <span className="dock__spacer" aria-hidden="true" />

      <div className="plasma-tray">
        <button
          type="button"
          className="plasma-tray__btn"
          aria-label="Status and Notifications"
          aria-expanded={popup === "system"}
          title="System Tray"
          onClick={() => toggle("system")}
        >
          <ChevronUp size={14} strokeWidth={1.8} />
          {online ? <Wifi size={16} strokeWidth={1.8} /> : <WifiOff size={16} strokeWidth={1.8} />}
          {battery && (
            <span className="plasma-tray__bat">
              {battery.charging ? <BatteryCharging size={17} strokeWidth={1.8} /> : <BatteryMedium size={17} strokeWidth={1.8} />}
              <span>{battery.level}%</span>
            </span>
          )}
        </button>

        <Clock open={popup === "calendar"} onToggle={() => toggle("calendar")} notices={notices} onDismiss={onDismiss} stacked />

        {onShowDesktop && (
          <button type="button" className="plasma-peek" aria-label="Peek at Desktop" title="Peek at Desktop (Alt D)" onClick={onShowDesktop}>
            <span aria-hidden="true" />
          </button>
        )}
      </div>

      {popup === "system" && <SystemMenu onDone={() => setPopup(null)} />}
    </nav>
  );
}
