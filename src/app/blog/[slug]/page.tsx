import { notFound } from "next/navigation";
import BlogArticleClient from "@/components/pages/BlogArticleClient";
import { getBlogPost, getRelatedPosts } from "@/data/store";

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  return <BlogArticleClient post={post} related={getRelatedPosts(post)} />;
}
