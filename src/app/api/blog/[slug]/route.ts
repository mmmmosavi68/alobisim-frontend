import { NextResponse } from "next/server";
import { getBlogPost, getRelatedPosts } from "@/data/store";
export async function GET(_req: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params; const post = getBlogPost(slug);
  if (!post) return NextResponse.json({ error: "Article not found" }, { status: 404 });
  return NextResponse.json({ post, related: getRelatedPosts(post), mode: "static-demo" });
}
