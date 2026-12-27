import type { Metadata } from "next";
import { Desktop } from "@/components/os/Desktop";
import linkedinData from "@/data/linkedin.json";

export function generateStaticParams() {
  return (linkedinData.posts as Array<{ index: number }>).map((p) => ({
    index: String(p.index),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ index: string }> }): Promise<Metadata> {
  const { index } = await params;
  const post = (linkedinData.posts as Array<{ index: number; title?: string; text?: string }>).find(
    (p) => String(p.index) === index,
  );
  return {
    title: post?.title ? `${post.title} | LinkedIn` : `LinkedIn Post #${index} | Sugeeth Jayaraj S A`,
    description: post?.text?.slice(0, 160),
  };
}

export default async function Page({ params }: { params: Promise<{ index: string }> }) {
  const { index } = await params;
  return <Desktop app="blog" arg={`linkedin-${index}`} />;
}
