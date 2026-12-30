import type { Metadata } from "next";
import { ArrowUpRight, Box } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Products",
  description: "Proprietary digital products engineered by Sahanbyte Technologies.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Digital Products"
        title="Proprietary platforms in"
        accent="development."
        description="Alongside custom client engineering, Sahanbyte develops scalable SaaS and enterprise software products designed for modern businesses."
      />
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-dashed border-border bg-surface p-12 sm:p-16">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-terracotta/30 bg-terracotta/10 text-terracotta">
              <Box className="h-6 w-6" />
            </div>
            <h2 className="mt-6 font-heading text-2xl font-bold text-foreground">
              Product Catalog Coming Soon
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Published products from Supabase will be listed here with licensing, documentation,
              and demo request flows.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-lime-volt px-5 py-3 text-sm font-bold text-obsidian hover:bg-lime-hover"
            >
              Partner With Us
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
