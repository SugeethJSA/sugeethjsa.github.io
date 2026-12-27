import { getBlogPosts } from "@/lib/blog";
import { getStories } from "@/lib/stories";
import { getDocs } from "@/lib/docs";
import { demos } from "@/data/demos";
import { initiatives } from "@/data/initiatives";
import { projects } from "@/data/portfolio";
import linkedinData from "@/data/linkedin.json";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sugeeth.dev";
  const now = new Date();

  const staticPaths = [
    "",
    "/about",
    "/experience",
    "/resume",
    "/achievements",
    "/personality",
    "/contact",
    "/projects",
    "/initiatives",
    "/demos",
    "/blog",
    "/stories",
    "/linkedin",
    "/docs",
    "/photos",
    "/terminal",
    "/settings",
    "/monitor",
    "/calculator",
    "/editor",
    "/games",
    "/assistant",
    "/activity",
    "/changelog",
  ];

  const staticPages = staticPaths.map((p) => ({
    url: `${baseUrl}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : p === "/projects" || p === "/initiatives" ? 0.9 : 0.7,
  }));

  const blogPosts = getBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const stories = getStories().map((story) => ({
    url: `${baseUrl}/stories/${story.slug}`,
    lastModified: new Date(story.date),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const docs = getDocs().map((doc) => ({
    url: `${baseUrl}/docs/${doc.slug}`,
    lastModified: new Date(doc.date),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const projectPages = projects.map((p) => ({
    url: `${baseUrl}/work/${p.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const initiativePages = initiatives.map((i) => ({
    url: `${baseUrl}/initiatives/${i.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const demoPages = demos.map((d) => ({
    url: `${baseUrl}/demos/${d.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const linkedinPages = (linkedinData.posts as Array<{ index: number }>).map((p) => ({
    url: `${baseUrl}/linkedin/${p.index}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [
    ...staticPages,
    ...projectPages,
    ...initiativePages,
    ...demoPages,
    ...blogPosts,
    ...stories,
    ...linkedinPages,
    ...docs,
  ];
}
