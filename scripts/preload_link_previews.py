import concurrent.futures
import html
import json
import pathlib
import re
import urllib.parse
import urllib.request

ROOT = pathlib.Path(r"C:\Users\sugee\Github\SugeethJSA\sugeethjsa.github.io")
DOCS_JSON = ROOT / "src" / "data" / "docs-pages.json"
BLOG_JSON = ROOT / "src" / "data" / "blog-posts.json"
OUT_JSON = ROOT / "src" / "data" / "link-previews.json"

URL_RE = re.compile(r"https?://[^\s)\]>\"'`]+")

def collect_urls():
    urls = set()
    for jp in (DOCS_JSON, BLOG_JSON):
        if not jp.exists():
            continue
        items = json.loads(jp.read_text(encoding="utf-8"))
        for it in items:
            txt = it.get("content", "")
            for m in URL_RE.findall(txt):
                u = m.rstrip(".,;:!?")
                # Skip image/binary files
                if re.search(r"\.(png|jpg|jpeg|gif|webp|svg|pdf|zip)(\?|$)", u, re.I):
                    continue
                urls.add(u)
    return sorted(urls)

def meta_content(page_html, *keys):
    for key in keys:
        # property="..." content="..." or name="..." content="..."
        pat = re.compile(
            rf'<meta[^>]+(?:property|name)=["\']{re.escape(key)}["\'][^>]+content=["\']([^"\']+)["\']',
            re.I,
        )
        m = pat.search(page_html)
        if m:
            return html.unescape(m.group(1).strip())
        pat_rev = re.compile(
            rf'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\']{re.escape(key)}["\']',
            re.I,
        )
        m = pat_rev.search(page_html)
        if m:
            return html.unescape(m.group(1).strip())
    return ""

def fallback_meta(url):
    p = urllib.parse.urlparse(url)
    host = p.netloc.replace("www.", "")
    seg = [s for s in p.path.split("/") if s]
    title = urllib.parse.unquote(seg[-1]).replace("-", " ").replace("_", " ").title() if seg else host
    return {
        "url": url,
        "host": host,
        "siteName": host,
        "title": title,
        "description": "",
        "image": "",
        "favicon": f"https://www.google.com/s2/favicons?domain={urllib.parse.quote(host)}&sz=64",
        "preloaded": False,
    }

def fetch_one(url):
    base = fallback_meta(url)
    try:
        req = urllib.request.Request(
            url,
            headers={
                "User-Agent": "Mozilla/5.0 (compatible; SugeethDocsPreloader/1.0)",
                "Accept": "text/html,application/xhtml+xml",
            },
        )
        with urllib.request.urlopen(req, timeout=7) as resp:
            ctype = resp.headers.get("Content-Type", "")
            if "html" not in ctype.lower():
                return base
            raw = resp.read(262144).decode("utf-8", errors="replace")
        og_title = meta_content(raw, "og:title", "twitter:title")
        if not og_title:
            tm = re.search(r"<title[^>]*>(.*?)</title>", raw, re.I | re.S)
            if tm:
                og_title = html.unescape(re.sub(r"\s+", " ", tm.group(1)).strip())
        og_desc = meta_content(raw, "og:description", "twitter:description", "description")
        og_site = meta_content(raw, "og:site_name") or base["host"]
        og_img = meta_content(raw, "og:image", "twitter:image")
        if og_img and not og_img.startswith("http"):
            og_img = urllib.parse.urljoin(url, og_img)
        return {
            "url": url,
            "host": base["host"],
            "siteName": og_site[:60],
            "title": (og_title or base["title"])[:120],
            "description": og_desc[:220],
            "image": og_img,
            "favicon": base["favicon"],
            "preloaded": bool(og_title or og_desc or og_img),
        }
    except Exception:
        return base

def main():
    urls = collect_urls()
    print(f"Found {len(urls)} unique URLs to preload...", flush=True)
    result = {}
    ok = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
        for url, data in zip(urls, ex.map(fetch_one, urls)):
            result[url] = data
            if data["preloaded"]:
                ok += 1
            print(f"  [{'OK' if data['preloaded'] else 'FALLBACK'}] {url[:75]} -> {data['title'][:45]}", flush=True)
    OUT_JSON.write_text(json.dumps(result, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSaved {len(result)} entries ({ok} preloaded live) to {OUT_JSON}")

if __name__ == "__main__":
    main()
