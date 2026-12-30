import type { Metadata } from "next";
import { ArrowUpRight, Building2 } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { TARGET_INDUSTRIES } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Industry-specific software engineering solutions designed by Sahanbyte Technologies.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Industry Solutions"
        title="Software tailored to your"
        accent="sector."
        description="Practical, reliable systems built around how businesses actually operate across Somaliland and international markets."
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TARGET_INDUSTRIES.map((industry, idx) => (
              <div
                key={industry.slug}
                className="flex flex-col justify-between rounded-3xl border border-border bg-surface p-6 transition hover:border-lime-volt/45"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Building2 className="h-5 w-5 text-lime-volt" />
                    <span className="font-mono text-xs text-muted-foreground">0{idx + 1}</span>
                  </div>
                  <h2 className="mt-5 font-heading text-xl font-bold text-foreground">
                    {industry.name}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">{industry.solutions}</p>
                </div>
                <Link
                  href="/get-a-quote"
                  className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-terracotta transition hover:text-lime-volt"
                >
                  Discuss solution
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
