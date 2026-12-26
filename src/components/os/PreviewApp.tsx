"use client";

import { ChevronLeft, ChevronRight, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type PreviewPayload = {
  images: string[];
  index?: number;
  title?: string;
};

/** Native OS Image Preview app (behaves as a full window inside the desktop shell). */
export function PreviewApp({ arg }: { arg?: string }) {
  const payload = useMemo<PreviewPayload>(() => {
    if (!arg) return { images: [] };
    try {
      const parsed = JSON.parse(arg) as PreviewPayload;
      return {
        images: Array.isArray(parsed.images) ? parsed.images : [],
        index: typeof parsed.index === "number" ? parsed.index : 0,
        title: parsed.title || "Image Preview",
      };
    } catch {
      return { images: [arg], index: 0, title: "Image Preview" };
    }
  }, [arg]);

  const { images, title = "Image Preview" } = payload;
  const [index, setIndex] = useState(payload.index ?? 0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState<{ x: number; y: number; ox: number; oy: number } | null>(null);

  useEffect(() => {
    setIndex(Math.min(Math.max(0, payload.index ?? 0), Math.max(0, images.length - 1)));
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [payload, images.length]);

  const setZoomClamped = (next: number) => {
    const z = Math.max(0.5, Math.min(4, +next.toFixed(2)));
    setZoom(z);
    if (z <= 1) setPan({ x: 0, y: 0 });
  };

  if (!images.length) {
    return (
      <div style={{ display: "grid", placeItems: "center", height: "100%", color: "var(--text-2)", fontSize: 14 }}>
        No image selected. Click any image in News or Docs to open it here.
      </div>
    );
  }

  const src = images[index] ?? images[0];

  return (
    <div
      className="pv-window"
      style={{ width: "100%", height: "100%", borderRadius: 0, border: 0, boxShadow: "none" }}
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" && images.length > 1) {
          setIndex((i) => (i + 1) % images.length);
          setZoom(1);
          setPan({ x: 0, y: 0 });
        } else if (e.key === "ArrowLeft" && images.length > 1) {
          setIndex((i) => (i - 1 + images.length) % images.length);
          setZoom(1);
          setPan({ x: 0, y: 0 });
        } else if (e.key === "+" || e.key === "=") setZoomClamped(zoom + 0.35);
        else if (e.key === "-") setZoomClamped(zoom - 0.35);
        else if (e.key === "0") setZoomClamped(1);
      }}
    >
      <div className="pv-window__bar" style={{ height: 40 }}>
        <div className="pv-window__title">
          <strong>{title}</strong>
          {images.length > 1 && <span>{index + 1} of {images.length}</span>}
        </div>
        <div className="pv-window__ctls">
          <button type="button" aria-label="Zoom out" title="Zoom out (-)" onClick={() => setZoomClamped(zoom - 0.35)}>
            <ZoomOut size={15} />
          </button>
          <input
            type="range"
            aria-label="Zoom level"
            min={50}
            max={400}
            step={10}
            value={Math.round(zoom * 100)}
            onChange={(e) => setZoomClamped(Number(e.target.value) / 100)}
          />
          <span className="pv-window__pct">{Math.round(zoom * 100)}%</span>
          <button type="button" aria-label="Zoom in" title="Zoom in (+)" onClick={() => setZoomClamped(zoom + 0.35)}>
            <ZoomIn size={15} />
          </button>
          <button type="button" aria-label="Fit to window" title="Fit (0)" onClick={() => setZoomClamped(1)}>
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div
        className="pv-window__stage"
        onWheel={(e) => {
          e.preventDefault();
          setZoomClamped(zoom + (e.deltaY < 0 ? 0.2 : -0.2));
        }}
        onPointerDown={(e) => {
          if (zoom <= 1 || e.button !== 0 || (e.target as HTMLElement).closest("button")) return;
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          setDragging({ x: e.clientX, y: e.clientY, ox: pan.x, oy: pan.y });
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          setPan({ x: dragging.ox + (e.clientX - dragging.x), y: dragging.oy + (e.clientY - dragging.y) });
        }}
        onPointerUp={() => setDragging(null)}
        onPointerCancel={() => setDragging(null)}
      >
        {images.length > 1 && (
          <button
            type="button"
            className="pv-window__nav pv-window__nav--prev"
            aria-label="Previous image"
            onClick={() => {
              setIndex((i) => (i - 1 + images.length) % images.length);
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
          >
            <ChevronLeft size={22} />
          </button>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`${title} image ${index + 1}`}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transition: dragging ? "none" : "transform 160ms ease",
            cursor: zoom > 1 ? (dragging ? "grabbing" : "grab") : "zoom-in",
          }}
          onDoubleClick={() => setZoomClamped(zoom > 1 ? 1 : 2)}
          draggable={false}
        />
        {images.length > 1 && (
          <button
            type="button"
            className="pv-window__nav pv-window__nav--next"
            aria-label="Next image"
            onClick={() => {
              setIndex((i) => (i + 1) % images.length);
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
          >
            <ChevronRight size={22} />
          </button>
        )}
      </div>

      {images.length > 1 && (
        <div className="pv-window__strip" aria-label="Thumbnails">
          {images.map((u, i) => (
            <button
              key={u}
              type="button"
              aria-current={i === index ? "true" : undefined}
              onClick={() => {
                setIndex(i);
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={u} alt={`Thumbnail ${i + 1}`} draggable={false} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
