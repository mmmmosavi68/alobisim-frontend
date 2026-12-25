import BlogListClient from "@/components/pages/BlogListClient";
import { BLOG_POSTS } from "@/data/store";

export default function BlogPage() {
  return <BlogListClient posts={BLOG_POSTS} />;
}
