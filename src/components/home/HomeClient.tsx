"use client";

import type { BlogPostRow, ProductRow } from "@/types/store";
import Hero from "./Hero";
import BrandMarquee from "./BrandMarquee";
import FeaturedShowcase from "./FeaturedShowcase";
import SignalDivider from "@/components/ui/SignalDivider";
import NewArrivalsRail from "./NewArrivalsRail";
import BestSellersRanked from "./BestSellersRanked";
import DealsAndTopology from "./DealsAndTopology";
import ProcessTimeline from "./ProcessTimeline";
import JournalPreview from "./JournalPreview";
import FinalCTA from "./FinalCTA";

export default function HomeClient({
  products,
  posts,
}: {
  products: ProductRow[];
  posts: BlogPostRow[];
}) {
  return (
    <>
      <Hero />
      <BrandMarquee />
      <FeaturedShowcase products={products} />
      <SignalDivider />
      <NewArrivalsRail products={products} />
      <BestSellersRanked products={products} />
      <SignalDivider flip />
      <DealsAndTopology products={products} />
      <ProcessTimeline />
      <SignalDivider />
      <JournalPreview posts={posts} />
      <FinalCTA />
    </>
  );
}
