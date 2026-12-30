import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { COMPANY, CORE_VALUES, REVENUE_MODELS } from "@/data/site-data";

export const metadata: Metadata = {
  title: "About Us",
  description: COMPANY.shortDescription,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Sahanbyte Technologies"
        title="Beyond Code."
        accent="Beyond Limits."
        description={COMPANY.shortDescription}
      />

      <section className="border-b border-border py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {COMPANY.fullDescription.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl border border-lime-volt/30 bg-surface p-7">
                <p className="font-mono text-xs font-semibold tracking-[0.18em] text-lime-volt uppercase">
                  Vision
                </p>
                <p className="mt-3 text-base leading-relaxed text-foreground">{COMPANY.vision}</p>
              </div>
              <div className="rounded-3xl border border-terracotta/30 bg-surface p-7">
                <p className="font-mono text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
                  Mission
                </p>
                <p className="mt-3 text-base leading-relaxed text-foreground">{COMPANY.mission}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-lime-volt uppercase">
              // Core Values
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">
              Principles that guide our engineering.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value, idx) => (
              <Reveal key={value.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-border bg-surface p-6">
                  <span className="font-mono text-xs font-semibold text-terracotta">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-bold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
              // Engagement Models
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">
              Flexible ways to partner with us.
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {REVENUE_MODELS.map((model) => (
              <div
                key={model}
                className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-5 text-sm font-medium text-foreground"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-volt" />
                <span>{model}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
