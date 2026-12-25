import HomeClient from "@/components/home/HomeClient";
import { BLOG_POSTS, PRODUCTS } from "@/data/store";

export default function HomePage() {
  return <HomeClient products={PRODUCTS} posts={BLOG_POSTS} />;
}
