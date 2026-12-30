import type { Metadata } from "next";
import { Briefcase } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Sahanbyte Technologies and help engineer modern software solutions.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build what&apos;s next"
        accent="with us."
        description="We welcome talented engineers, designers, and problem-solvers who care deeply about software craft."
      />
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-dashed border-border bg-surface p-12 sm:p-16">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-volt/30 bg-lime-volt/10 text-lime-volt">
              <Briefcase className="h-6 w-6" />
            </div>
            <h2 className="mt-6 font-heading text-2xl font-bold text-foreground">
              Open Roles Published via HR Module
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              There are no published roles listed right now. Feel free to send your introduction
              through our contact page — we are always glad to connect with great builders.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-lime-volt px-5 py-3 text-sm font-bold text-obsidian hover:bg-lime-hover"
            >
              Send an Introduction
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
