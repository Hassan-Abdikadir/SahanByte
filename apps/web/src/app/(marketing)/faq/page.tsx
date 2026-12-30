import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { FAQS } from "@/data/site-data";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Sahanbyte Technologies.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked"
        accent="questions."
        description="Quick answers about how we work, our engineering services, and starting a project."
      />
      <section className="py-20">
        <div className="mx-auto max-w-4xl space-y-4 px-4 sm:px-6 lg:px-8">
          {FAQS.map((item, i) => (
            <div
              key={item.q}
              className="rounded-2xl border border-border bg-surface p-6 transition hover:border-lime-volt/40"
            >
              <p className="font-mono text-[11px] font-semibold text-terracotta">0{i + 1}</p>
              <h2 className="mt-2 font-heading text-xl font-bold text-foreground">{item.q}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
