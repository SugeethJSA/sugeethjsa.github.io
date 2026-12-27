import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Desktop } from "@/components/os/Desktop";
import { getStories, getStory } from "@/lib/stories";

export async function generateStaticParams() {
  return getStories().map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const story = getStory(resolvedParams.slug);
  if (!story) return {};
  return {
    title: `${story.title} | Stories`,
    description: story.description,
    openGraph: { title: story.title, description: story.description },
  };
}

export default async function StoryPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  if (!getStory(resolvedParams.slug)) notFound();
  return <Desktop app="stories" arg={resolvedParams.slug} />;
}
