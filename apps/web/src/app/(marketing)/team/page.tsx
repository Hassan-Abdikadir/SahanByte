import type { Metadata } from "next";
import { Users } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the engineers, designers, and builders behind Sahanbyte Technologies.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="People behind the"
        accent="engineering."
        description="A team combining technical expertise, creative thinking, and modern engineering practices."
      />
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-dashed border-border bg-surface p-12 sm:p-16">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-volt/30 bg-lime-volt/10 text-lime-volt">
              <Users className="h-6 w-6" />
            </div>
            <h2 className="mt-6 font-heading text-2xl font-bold text-foreground">
              Team Directory Managed via CMS
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Team profiles are managed dynamically inside the Admin Dashboard once Supabase is
              connected.
            </p>
            <Link
              href="/careers"
              className="mt-8 inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground hover:border-lime-volt/40"
            >
              View Open Positions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
