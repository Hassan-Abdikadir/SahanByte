import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { ADDITIONAL_SERVICES, MAIN_SERVICES } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom Software Development, Web & Mobile Applications, Data Analytics, AI Solutions, and Digital Transformation.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering Services"
        title="Technology services built for"
        accent="growth."
        description="End-to-end software engineering — from architecture and UI/UX to scalable cloud deployment and AI automation."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          {MAIN_SERVICES.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 0.04}>
              <div
                id={service.slug}
                className="scroll-mt-32 rounded-3xl border border-border bg-surface p-8 transition hover:border-lime-volt/45 sm:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-8">
                    <span className="font-mono text-xs font-semibold text-lime-volt">
                      SERVICE {service.number}
                    </span>
                    <h2 className="mt-3 font-heading text-3xl font-bold text-foreground">
                      {service.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="rounded-lg border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex lg:col-span-4 lg:justify-end">
                    <Link
                      href="/get-a-quote"
                      className="inline-flex items-center gap-2 rounded-2xl bg-lime-volt px-6 py-3.5 text-sm font-bold text-obsidian transition hover:bg-lime-hover"
                    >
                      Start This Project
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}

          <div className="mt-16 rounded-3xl border border-border bg-obsidian-deep p-8 text-white sm:p-10">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
              Additional Engineering Capabilities
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold sm:text-3xl">
              Specialized support across the full stack.
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ADDITIONAL_SERVICES.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-[#e4eae5]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-volt" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
