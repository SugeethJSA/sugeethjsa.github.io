import type { Metadata } from "next";
import { Desktop } from "@/components/os/Desktop";
import { demos } from "@/data/demos";

export function generateStaticParams() {
  return demos.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const demo = demos.find((d) => d.id === id);
  return {
    title: demo ? `${demo.title} | Live Demo` : "Live Demo | Sugeeth Jayaraj S A",
    description: demo?.blurb,
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Desktop app="browser" arg={id} />;
}
