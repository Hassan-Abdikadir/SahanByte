"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, ShieldCheck, Sparkles, Terminal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { COMPANY, UI_COPY } from "@/data/site-data";
import { useLocaleStore } from "@/stores/locale-store";

export function HeroSection() {
  const { locale } = useLocaleStore();
  const copy = UI_COPY[locale];

  return (
    <section className="bg-grid-pattern relative overflow-hidden border-b border-border pb-20 pt-14 sm:pb-28 sm:pt-20">
      {/* Ambient surgical lighting */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-lime-volt/[0.11] blur-[140px]" />
      <div className="pointer-events-none absolute right-[-120px] bottom-0 h-[380px] w-[380px] rounded-full bg-terracotta/[0.12] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial headline */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-lime-volt/30 bg-surface/80 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-lime-volt" />
              <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-foreground uppercase">
                {copy.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-heading text-5xl leading-[1.02] font-bold tracking-tight text-foreground sm:text-6xl lg:text-[68px]"
            >
              {copy.heroTitleLine1}
              <br />
              {copy.heroTitleLine2}{" "}
              <span className="relative inline-block text-lime-volt">
                {copy.heroTitleAccent}
                <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-lime-volt to-terracotta" />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
            >
              {copy.heroSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/get-a-quote"
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-lime-volt px-7 py-4 text-sm font-bold text-obsidian shadow-[0_12px_40px_rgba(213,241,106,0.22)] transition-all hover:scale-[1.02] hover:bg-lime-hover"
              >
                {copy.startProject}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-2xl border border-border bg-surface/70 px-7 py-4 text-sm font-semibold text-foreground backdrop-blur-md transition hover:border-lime-volt/50"
              >
                {copy.exploreWork}
                <ArrowDownRight className="h-4 w-4 text-terracotta" />
              </Link>
            </motion.div>

            {/* Brand pillars strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-border pt-6"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-lime-volt uppercase">Focus</p>
                <p className="mt-1 text-sm font-medium text-foreground">Custom &amp; AI</p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold text-terracotta uppercase">Market</p>
                <p className="mt-1 text-sm font-medium text-foreground">Somaliland + Global</p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold text-lime-volt uppercase">Model</p>
                <p className="mt-1 text-sm font-medium text-foreground">B2B &amp; Products</p>
              </div>
            </motion.div>
          </div>

          {/* Right architectural brand console card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-lime-volt/25 bg-obsidian-deep p-6 text-[#f3f5f1] shadow-[0_32px_90px_rgba(0,0,0,0.45)] sm:p-8">
              <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-lime-volt/15 blur-[90px]" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-terracotta/15 blur-[90px]" />

              {/* Console Header */}
              <div className="relative flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-terracotta" />
                  <span className="h-2.5 w-2.5 rounded-full bg-lime-volt" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                </div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-lime-volt uppercase">
                  system.blueprint
                </span>
              </div>

              {/* Official Brand Visual */}
              <div className="relative mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e0c] p-4">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/logos/long-logo.png"
                    alt="Sahanbyte Software Engineering — Engineering What's Next."
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              {/* Architectural Capabilities */}
              <div className="relative mt-6 grid grid-cols-3 gap-3">
                {[
                  { icon: Terminal, label: "Web & API", sub: "Next + Nest" },
                  { icon: Sparkles, label: "AI Systems", sub: "Automation" },
                  { icon: ShieldCheck, label: "Secure DB", sub: "PostgreSQL" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-lime-volt/40"
                  >
                    <item.icon className="h-4 w-4 text-lime-volt" />
                    <p className="mt-2 font-heading text-xs font-semibold text-white">
                      {item.label}
                    </p>
                    <p className="font-mono text-[10px] text-[#9aa69d]">{item.sub}</p>
                  </div>
                ))}
              </div>

              <div className="relative mt-6 flex items-center justify-between rounded-2xl border border-lime-volt/20 bg-lime-volt/[0.06] px-4 py-3">
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#dfe6e0] uppercase">
                  {COMPANY.slogan}
                </span>
                <span className="h-2 w-2 rounded-full bg-terracotta" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
