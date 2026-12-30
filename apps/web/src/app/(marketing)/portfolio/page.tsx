import type { Metadata } from "next";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected engineering work and case studies from Sahanbyte Technologies.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Case studies &"
        accent="portfolio."
        description="Published software projects and case studies managed through the Sahanbyte CMS. Only verified client work is showcased here."
      />
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-dashed border-border bg-surface p-12 sm:p-16">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-volt/30 bg-lime-volt/10 text-lime-volt">
              <FolderGit2 className="h-6 w-6" />
            </div>
            <h2 className="mt-6 font-heading text-2xl font-bold text-foreground">
              Portfolio Connected to Admin CMS
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              We publish only real, verified client case studies. Once you add and publish projects
              via the Admin Dashboard connected to Supabase, they will automatically appear here.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/get-a-quote"
                className="inline-flex items-center gap-2 rounded-xl bg-lime-volt px-5 py-3 text-sm font-bold text-obsidian hover:bg-lime-hover"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/admin/login"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground hover:border-lime-volt/40"
              >
                Open Admin Portal
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
