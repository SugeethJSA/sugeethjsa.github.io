import json
import pathlib

ROOT = pathlib.Path(r"C:\Users\sugee\Github\SugeethJSA\sugeethjsa.github.io")
DATA = ROOT / "src" / "data"
PUB = ROOT / "public"
OUT_DIR = PUB / "llms"
OUT_DIR.mkdir(parents=True, exist_ok=True)

SITE = "https://sugeeth.dev"

portfolio = json.loads((DATA / "portfolio.json").read_text(encoding="utf-8"))
linkedin = json.loads((DATA / "linkedin.json").read_text(encoding="utf-8"))
blog_all = json.loads((DATA / "blog-posts.json").read_text(encoding="utf-8"))
docs_all = json.loads((DATA / "docs-pages.json").read_text(encoding="utf-8"))

blog_posts = [p for p in blog_all if p.get("channel") == "blog"]
stories = [p for p in blog_all if p.get("channel") == "stories"]

p = linkedin["profile"]

# 1. about.md
about_md = [
    f"# {p['name']} — About",
    "",
    f"- **Pronouns**: {p['pronouns']}",
    f"- **Headline**: {p['headline']}",
    f"- **Location**: {p['location']}",
    f"- **Institution**: {p['institution']}",
    f"- **LinkedIn**: {p['publicUrl']} ({p['followers']} followers, {p['connections']} connections)",
    f"- **GitHub**: https://github.com/SugeethJSA",
    f"- **Email**: hello@sugeethjsa.com",
    f"- **Causes**: {', '.join(p['causes'])}",
    "",
    "## Bio",
    "",
    *portfolio["profile"]["bio"],
    "",
    "## Education",
    "",
]
for ed in linkedin["education"]:
    about_md.append(f"### {ed['school']} — {ed['degree']} ({ed['period']})")
    if ed.get("grade"):
        about_md.append(f"- **Grade**: {ed['grade']}")
    about_md.append(ed["description"])
    if ed.get("activities"):
        about_md.append(f"- **Activities & societies**: {ed['activities']}")
    about_md.append("")
about_md += ["## Languages", ""]
for l in linkedin["languages"]:
    about_md.append(f"- **{l['name']}**: {l['proficiency']}")
about_md += ["", "## Organizations", ""]
for o in linkedin["organizations"]:
    about_md.append(f"- **{o['name']}** — {o['role']} ({o['time']})")
about_md += ["", f"## Skills ({len(linkedin['skills'])})", "", ", ".join(linkedin["skills"]), ""]
about_text = "\n".join(about_md)
(OUT_DIR / "about.md").write_text(about_text, encoding="utf-8")

# 2. experience.md
exp_md = [f"# {p['name']} — Experience ({len(linkedin['experience'])} roles)", ""]
for e in linkedin["experience"]:
    exp_md.append(f"## {e['role']} — {e['org']}")
    meta = [e.get("time", ""), e.get("employmentType", ""), e.get("location", "")]
    exp_md.append(f"*{ ' | '.join(x for x in meta if x) }*")
    exp_md.append("")
    for n in e.get("notes", []):
        exp_md.append(f"- {n}")
    exp_md.append("")
exp_md += [f"## Volunteering ({len(linkedin['volunteering'])})", ""]
for v in linkedin["volunteering"]:
    exp_md.append(f"- **{v['role']}** — {v['org']} ({v['time']}, {v['cause']})")
    if v.get("description"):
        exp_md.append(f"  {v['description']}")
exp_md.append("")
exp_text = "\n".join(exp_md)
(OUT_DIR / "experience.md").write_text(exp_text, encoding="utf-8")

# 3. projects.md
proj_md = [f"# {p['name']} — Verified Projects ({len(portfolio['projects'])})", ""]
for pr in portfolio["projects"]:
    proj_md.append(f"## {pr['title']}")
    proj_md.append(f"- **Category**: {pr.get('category', 'Development')}")
    if pr.get("technologies"):
        proj_md.append(f"- **Technologies**: {', '.join(pr['technologies'])}")
    if pr.get("github"):
        proj_md.append(f"- **Source**: {pr['github']}")
    if pr.get("demo") and pr["demo"] != "#":
        proj_md.append(f"- **Demo / Link**: {pr['demo']}")
    proj_md.append("")
    proj_md.append(pr.get("description", ""))
    proj_md.append("")
proj_text = "\n".join(proj_md)
(OUT_DIR / "projects.md").write_text(proj_text, encoding="utf-8")

# 4. achievements.md
ach_md = [f"# {p['name']} — Achievements, Honors, Test Scores & Certifications", ""]
ach_md += [f"## Honors & Awards ({len(linkedin['honors'])})", ""]
for h in linkedin["honors"]:
    ach_md.append(f"### {h['title']}")
    ach_md.append(f"*{h['issuer']} · {h['date']}*")
    ach_md.append("")
    ach_md.append(h["description"])
    ach_md.append("")
ach_md += [f"## Test Scores ({len(linkedin['testScores'])})", ""]
for t in linkedin["testScores"]:
    ach_md.append(f"- **{t['title']}**: `{t['score']}` ({t['date']}) — {t['description']}")
ach_md += ["", f"## Licenses & Certifications ({len(linkedin['certifications'])})", ""]
for c in linkedin["certifications"]:
    cid = f" · Credential ID: `{c['credentialId']}`" if c.get("credentialId") else ""
    ach_md.append(f"- **{c['title']}** — {c['issuer']} ({c['issued']}){cid}")
ach_md.append("")
ach_text = "\n".join(ach_md)
(OUT_DIR / "achievements.md").write_text(ach_text, encoding="utf-8")

# 5. blog.md
blog_md = [f"# {p['name']} — Blog ({len(blog_posts)} posts)", ""]
for post in blog_posts:
    blog_md.append(f"## {post['title']}")
    blog_md.append(f"*Date: {post['date']} · {post['readingTime']} · Tags: {', '.join(post.get('tags', []))} · URL: {SITE}{post['href']}*")
    blog_md.append("")
    if post.get("description"):
        blog_md.append(f"> {post['description']}")
        blog_md.append("")
    blog_md.append(post["content"])
    blog_md.append("\n---\n")
blog_text = "\n".join(blog_md)
(OUT_DIR / "blog.md").write_text(blog_text, encoding="utf-8")

# 6. stories.md
st_md = [f"# {p['name']} — Stories ({len(stories)} stories)", ""]
for post in stories:
    st_md.append(f"## {post['title']}")
    st_md.append(f"*Date: {post['date']} · {post['readingTime']} · Tags: {', '.join(post.get('tags', []))} · URL: {SITE}{post['href']}*")
    st_md.append("")
    if post.get("description"):
        st_md.append(f"> {post['description']}")
        st_md.append("")
    st_md.append(post["content"])
    st_md.append("\n---\n")
st_text = "\n".join(st_md)
(OUT_DIR / "stories.md").write_text(st_text, encoding="utf-8")

# 7. docs.md
docs_md = [f"# {p['name']} — Documentation ({len(docs_all)} pages)", ""]
for d in docs_all:
    docs_md.append(f"## {d['title']} (`{d['relPath']}`)")
    docs_md.append(f"*URL: {SITE}{d['href']}*")
    docs_md.append("")
    if d.get("description"):
        docs_md.append(f"> {d['description']}")
        docs_md.append("")
    docs_md.append(d["content"])
    docs_md.append("\n---\n")
docs_text = "\n".join(docs_md)
(OUT_DIR / "docs.md").write_text(docs_text, encoding="utf-8")

# 8. linkedin-posts.md
li_md = [f"# {p['name']} — LinkedIn Activity & Posts ({len(linkedin['posts'])})", ""]
for post in linkedin["posts"]:
    li_md.append(f"## #{post['index']} [{post['type'].upper()}] {post['author']} ({post['relativeDate']})")
    li_md.append("")
    li_md.append(post["rawText"])
    li_md.append("\n---\n")
li_text = "\n".join(li_md)
(OUT_DIR / "linkedin-posts.md").write_text(li_text, encoding="utf-8")

# 9. Master llms.txt index (following llmstxt.org convention)
index_md = f"""# {p['name']}

> {p['headline']}

Plain-text, LLM-friendly Markdown mirrors of every app and page inside Sugeeth Jayaraj S A's interactive OS portfolio (`{SITE}`).

## Complete Portfolio
- [Full Site Dump]({SITE}/llms-full.txt): Everything below combined into a single Markdown document.

## Apps & Sections
- [About]({SITE}/llms/about.md): Bio, pronouns, headline, education (5), languages, organizations, causes, and all 100 skills.
- [Experience]({SITE}/llms/experience.md): Complete experience history ({len(linkedin['experience'])} roles) and volunteering ({len(linkedin['volunteering'])} entries).
- [Projects]({SITE}/llms/projects.md): {len(portfolio['projects'])} verified projects with descriptions, technologies, source URLs, and demos.
- [Achievements]({SITE}/llms/achievements.md): Honors & awards ({len(linkedin['honors'])}), test scores ({len(linkedin['testScores'])}), and certifications ({len(linkedin['certifications'])}).
- [Blog]({SITE}/llms/blog.md): All {len(blog_posts)} blog articles in full Markdown.
- [Stories]({SITE}/llms/stories.md): All {len(stories)} personal stories in full Markdown.
- [Docs]({SITE}/llms/docs.md): All {len(docs_all)} technical documentation pages (Spring PDF Tools, Spring Lock, HSAG, Tips & Guides).
- [LinkedIn Activity]({SITE}/llms/linkedin-posts.md): All {len(linkedin['posts'])} LinkedIn posts & reposts verbatim.

## Optional
- [RSS Feed]({SITE}/rss.xml): Blog RSS feed.
- [Sitemap]({SITE}/sitemap.xml): XML sitemap.
- [Search Index]({SITE}/search-index.json): JSON search index.
"""
(PUB / "llms.txt").write_text(index_md, encoding="utf-8")

# 10. Full combined llms-full.txt
full_md = "\n\n---\n\n".join([
    about_text,
    exp_text,
    proj_text,
    ach_text,
    blog_text,
    st_text,
    docs_text,
    li_text,
])
(PUB / "llms-full.txt").write_text(full_md, encoding="utf-8")

print(f"Generated llms.txt ({(PUB/'llms.txt').stat().st_size} B), llms-full.txt ({(PUB/'llms-full.txt').stat().st_size} B), and 8 per-app markdown files in public/llms/")
