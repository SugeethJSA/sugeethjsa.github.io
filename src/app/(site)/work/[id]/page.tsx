import type { Metadata } from "next";
import { Desktop } from "@/components/os/Desktop";
import { projects } from "@/data/portfolio";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  return {
    title: project ? `${project.title} | Projects` : "Project | Sugeeth Jayaraj S A",
    description: project?.signal,
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Desktop app="projects" arg={id} />;
}
