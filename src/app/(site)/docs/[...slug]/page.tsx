import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Desktop } from "@/components/os/Desktop";
import { getAllProjects, getDoc } from "@/lib/docs";

export async function generateStaticParams() {
  const projects = getAllProjects();
  const params: { slug: string[] }[] = [];
  for (const project of projects) {
    for (const page of project.pages) {
      params.push({ slug: page.segments });
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const doc = getDoc(resolvedParams.slug.join("/"));
  if (!doc) return {};
  return {
    title: `${doc.title} | Docs`,
    description: doc.description,
    openGraph: { title: doc.title, description: doc.description },
  };
}

export default async function DocPost({ params }: { params: Promise<{ slug: string[] }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug.join("/");
  if (!getDoc(slug)) notFound();
  return <Desktop app="docs" arg={slug} />;
}
