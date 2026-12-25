import { Desktop } from "@/components/os/Desktop";
import { profile, projects } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="os-root">
      <Desktop />
      <noscript>
        <style>{".desk{display:none}"}</style>
        <div className="plain">
          <h1>{profile.name}</h1>
          <p>{profile.bio}</p>
          <p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a> · <a href={profile.github}>GitHub</a> ·{" "}
            <a href={profile.linkedin}>LinkedIn</a> · <a href={profile.resume}>Resume</a> ·{" "}
            <a href="/llms.txt">llms.txt</a> · <a href="/llms-full.txt">llms-full.txt</a>
          </p>
          <ul>
            {projects.map((p) => (
              <li key={p.id}>
                {p.trashed ? p.title : <a href={p.github}>{p.title}</a>}. {p.signal}
              </li>
            ))}
          </ul>
        </div>
      </noscript>
    </div>
  );
}
