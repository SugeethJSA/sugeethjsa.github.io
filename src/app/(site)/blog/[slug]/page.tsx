import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Desktop } from "@/components/os/Desktop";
import { getBlogPost, getBlogPosts } from "@/lib/blog";

export async function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const post = getBlogPost(resolvedParams.slug);
  if (!post) return {};
  return {
    title: `${post.title} | News`,
    description: post.description,
    openGraph: { title: post.title, description: post.description },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  if (!getBlogPost(resolvedParams.slug)) notFound();
  return <Desktop app="blog" arg={resolvedParams.slug} />;
}
