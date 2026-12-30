import type { Metadata } from "next";
import { Newspaper } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Insights",
  description: "Engineering insights, articles, and updates from Sahanbyte Technologies.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights & Blog"
        title="Engineering notes &"
        accent="perspectives."
        description="Articles on software architecture, artificial intelligence, product engineering, and digital transformation."
      />
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-dashed border-border bg-surface p-12 sm:p-16">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-terracotta/30 bg-terracotta/10 text-terracotta">
              <Newspaper className="h-6 w-6" />
            </div>
            <h2 className="mt-6 font-heading text-2xl font-bold text-foreground">
              Articles Coming Soon
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Published blog posts from the Sahanbyte Admin CMS will appear here with full SEO
              metadata and category filtering.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
