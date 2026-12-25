import Link from "next/link";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="os-root" style={{ minHeight: "100vh", background: "#1d1d1d", color: "#f2f2f2" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 50, display: "flex", alignItems: "center", gap: 12, height: 36, padding: "0 14px", background: "#1d1d1d", borderBottom: "1px solid rgba(255,255,255,0.08)", fontSize: 13, fontFamily: "var(--font-sans), system-ui, sans-serif" }}>
        <Link href="/" style={{ color: "#f7f7f7", textDecoration: "none", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: 4, background: "#e95420", display: "inline-block" }} />
          sugeethjsa.com
        </Link>
        <span style={{ color: "rgba(255,255,255,0.35)" }}>/</span>
        <nav style={{ display: "flex", gap: 14, fontSize: 12, color: "#d0d0d0" }}>
          <Link href="/about" style={{ color: "inherit", textDecoration: "none" }}>About</Link>
          <Link href="/projects" style={{ color: "inherit", textDecoration: "none" }}>Projects</Link>
          <Link href="/achievements" style={{ color: "inherit", textDecoration: "none" }}>Achievements</Link>
          <Link href="/blog" style={{ color: "inherit", textDecoration: "none" }}>Blog</Link>
          <Link href="/docs" style={{ color: "inherit", textDecoration: "none" }}>Docs</Link>
          <Link href="/stories" style={{ color: "inherit", textDecoration: "none" }}>Stories</Link>
        </nav>
        <span style={{ marginLeft: "auto", fontSize: 11, color: "#bdbdbd" }}>Back to desktop ↗</span>
      </header>
      <main style={{ maxWidth: 980, margin: "0 auto", padding: "32px 20px 64px", fontFamily: "var(--font-sans), system-ui, sans-serif" }}>
        {children}
      </main>
    </div>
  );
}
