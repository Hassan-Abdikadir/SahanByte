"use client";

import {
  ArrowUpRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Code2,
  Layers,
  Shield,
  Smartphone,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import {
  ADDITIONAL_SERVICES,
  COMPANY,
  DELIVERY_PROCESS,
  MAIN_SERVICES,
  TARGET_INDUSTRIES,
  TECH_STACK,
  WHY_CHOOSE_US,
} from "@/data/site-data";
import { useLocaleStore } from "@/stores/locale-store";

const iconMap = {
  Code2,
  Smartphone,
  BarChart3,
  Sparkles,
  Layers,
} as const;

export function HomeSections() {
  const { locale } = useLocaleStore();

  return (
    <>
      {/* Tech Marquee Strip */}
      <section className="overflow-hidden border-b border-border bg-obsidian-deep py-4">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
          {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-[#c7d1c9] uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-lime-volt" />
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Company Introduction */}
      <section className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
                // About Sahanbyte
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                Software built with <span className="text-lime-volt">precision</span> and purpose.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="text-lg leading-relaxed text-muted-foreground">
                {COMPANY.fullDescription[0]}
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-surface p-6">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-lime-volt uppercase">
                    Vision
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground">
                    {COMPANY.vision}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-6">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-terracotta uppercase">
                    Mission
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground">
                    {COMPANY.mission}
                  </p>
                </div>
              </div>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-foreground uppercase transition hover:text-lime-volt"
              >
                Read our full story
                <ArrowUpRight className="h-4 w-4 text-lime-volt" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Services Bento */}
      <section className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-lime-volt uppercase">
                // Core Services
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                Capabilities engineered to scale.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-lime-volt/60 sm:self-auto"
            >
              View all services
              <ArrowUpRight className="h-4 w-4 text-lime-volt" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {MAIN_SERVICES.map((service, index) => {
              const Icon = iconMap[service.icon];
              const isWide = index === 0;
              return (
                <Reveal
                  key={service.slug}
                  delay={index * 0.06}
                  className={isWide ? "md:col-span-2" : ""}
                >
                  <Link
                    href={`/services#${service.slug}`}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-lime-volt/50 hover:shadow-[0_24px_60px_rgba(0,0,0,0.22)]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-lime-volt/25 bg-lime-volt/10 text-lime-volt transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-muted-foreground">
                          {service.number}
                        </span>
                      </div>
                      <h3 className="mt-6 font-heading text-2xl font-bold text-foreground">
                        {locale === "so" ? service.titleSo : service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {locale === "so" ? service.descriptionSo : service.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                      {service.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="rounded-lg border border-border bg-background/60 px-2.5 py-1 font-mono text-[10px] font-medium text-muted-foreground"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          {/* Additional Services strip */}
          <Reveal delay={0.2} className="mt-8 rounded-3xl border border-border bg-surface/60 p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
                Also Delivering
              </p>
              <div className="flex flex-wrap gap-2">
                {ADDITIONAL_SERVICES.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-lime-volt" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Choose Sahanbyte */}
      <section className="border-b border-border bg-obsidian-deep py-20 text-[#f3f5f1] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-lime-volt uppercase">
              // Why Choose Sahanbyte
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Engineered like a long-term technology partner.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 0.06}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-lime-volt/40">
                  <span className="font-mono text-xs font-semibold text-terracotta">
                    {item.number}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9aa69d]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
                // Industries We Serve
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                Built for real operational sectors.
              </h2>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 self-start font-mono text-xs font-semibold tracking-[0.14em] text-foreground uppercase transition hover:text-lime-volt sm:self-auto"
            >
              Explore solutions
              <ArrowUpRight className="h-4 w-4 text-lime-volt" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TARGET_INDUSTRIES.map((industry, idx) => (
              <Reveal key={industry.slug} delay={idx * 0.04}>
                <div className="h-full rounded-2xl border border-border bg-surface p-5 transition hover:border-lime-volt/45">
                  <Building2 className="h-5 w-5 text-lime-volt" />
                  <h3 className="mt-4 font-heading text-base font-bold text-foreground">
                    {industry.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {industry.solutions}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-lime-volt uppercase">
              // Delivery Process
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              From idea to production in four clear stages.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_PROCESS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.07}>
                <div className="relative h-full rounded-3xl border border-border bg-surface p-6">
                  <span className="font-mono text-3xl font-bold text-lime-volt">{item.step}</span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Strong CTA */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-lime-volt/30 bg-obsidian-deep p-10 text-center text-white sm:p-16">
              <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-lime-volt/20 blur-[120px]" />
              <div className="pointer-events-none absolute right-10 bottom-0 h-56 w-56 rounded-full bg-terracotta/20 blur-[110px]" />
              <div className="relative mx-auto max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-lime-volt/30 bg-lime-volt/10 px-4 py-1 font-mono text-[11px] font-semibold tracking-[0.18em] text-lime-volt uppercase">
                  <Shield className="h-3.5 w-3.5" />
                  Ready to build?
                </span>
                <h2 className="mt-6 font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  Let&apos;s engineer your next digital platform.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#b6c1b9] sm:text-lg">
                  Tell us about your project, timeline, and business objectives. We will prepare a
                  structured technical plan and estimate.
                </p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/get-a-quote"
                    className="inline-flex items-center gap-2 rounded-2xl bg-lime-volt px-7 py-4 text-sm font-bold text-obsidian transition hover:bg-lime-hover"
                  >
                    Request a Project Quote
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition hover:border-lime-volt/50"
                  >
                    Talk to Our Team
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
