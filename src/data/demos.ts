import { projects } from "./portfolio";

export type Demo = { id: string; title: string; blurb: string; url: string; image?: string; github: string; project?: boolean };

const fromProjects: Demo[] = projects.flatMap((p) =>
  p.demo ? [{ id: p.id, title: p.title, blurb: p.signal, url: p.demo, image: p.image, github: p.github, project: true }] : [],
);

export const demos: Demo[] = fromProjects;
export const findDemo = (id?: string) => demos.find((d) => d.id === id);

const NO_FRAME: string[] = [];
const host = (d: Demo) => { try { return new URL(d.url).host; } catch { return ""; } };
export const canEmbed = (d: Demo) => !NO_FRAME.includes(host(d));
export const mayBeAsleep = (_d: Demo) => false;
