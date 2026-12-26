import type { Metadata } from "next";
import { Desktop } from "@/components/os/Desktop";
import { initiatives } from "@/data/initiatives";

export function generateStaticParams() {
  return initiatives.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const init = initiatives.find((i) => i.id === id);
  return {
    title: init ? `${init.name} | Initiatives` : "Initiative | Sugeeth Jayaraj S A",
    description: init?.summary,
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Desktop app="projects" arg={`init:${id}`} />;
}
