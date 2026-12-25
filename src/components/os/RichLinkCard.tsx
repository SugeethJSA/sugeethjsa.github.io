"use client";

import { ArrowUpRight, Globe } from "lucide-react";
import { useState } from "react";
import rawPreviews from "@/data/link-previews.json";

type LinkPreview = {
  url: string;
  host: string;
  siteName: string;
  title: string;
  description: string;
  image: string;
  favicon: string;
  preloaded: boolean;
};

const previews = rawPreviews as Record<string, LinkPreview>;

function lookupPreview(href: string, label?: string): LinkPreview {
  const clean = href.replace(/[.,;:!?]+$/, "");
  if (previews[clean]) return previews[clean];
  if (previews[href]) return previews[href];

  let host = href;
  let pathHint = "";
  try {
    const u = new URL(href);
    host = u.hostname.replace(/^www\./, "");
    const seg = u.pathname.split("/").filter(Boolean).slice(-1)[0] ?? "";
    pathHint = seg ? decodeURIComponent(seg).replace(/[-_]+/g, " ") : "";
  } catch {
    host = href;
  }
  return {
    url: href,
    host,
    siteName: host,
    title:
      label && label !== href
        ? label
        : pathHint
          ? pathHint.replace(/\b\w/g, (c) => c.toUpperCase())
          : host,
    description: "",
    image: "",
    favicon: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`,
    preloaded: false,
  };
}

/** Shared Craft.do-inspired rich link card backed by build-time preloaded metadata. */
export function RichLinkCard({ href, label }: { href: string; label?: string }) {
  const info = lookupPreview(href, label);
  const [iconFailed, setIconFailed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const hasImage = Boolean(info.image && !imgFailed);

  return (
    <a className={`rlc${hasImage ? " rlc--media" : ""}`} href={href} target="_blank" rel="noreferrer">
      <div className="rlc__body">
        <div className="rlc__site">
          <span className="rlc__fav" aria-hidden="true">
            {iconFailed ? (
              <Globe size={13} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={info.favicon} alt="" width={16} height={16} onError={() => setIconFailed(true)} />
            )}
          </span>
          <span className="rlc__sitename">{info.siteName || info.host}</span>
          <ArrowUpRight size={13} className="rlc__arrow" />
        </div>
        <strong className="rlc__title">{info.title}</strong>
        {info.description && <p className="rlc__desc">{info.description}</p>}
        <small className="rlc__url">{href.replace(/^https?:\/\//, "").replace(/\/$/, "")}</small>
      </div>
      {hasImage && (
        <div className="rlc__thumb">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={info.image} alt="" loading="lazy" onError={() => setImgFailed(true)} />
        </div>
      )}
    </a>
  );
}
