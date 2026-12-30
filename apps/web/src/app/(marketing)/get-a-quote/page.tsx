import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { QuoteForm } from "@/components/forms/quote-form";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Request a project estimate and technical proposal from Sahanbyte Technologies.",
};

export default function GetAQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Start a Project"
        title="Request a project"
        accent="quote."
        description="Share your requirements and our team will prepare a structured engineering plan and estimate."
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-border bg-obsidian-deep p-7 text-white">
                <p className="font-mono text-xs font-semibold tracking-[0.18em] text-lime-volt uppercase">
                  What Happens Next
                </p>
                <ul className="mt-6 space-y-4 text-sm text-[#cbd4cd]">
                  {[
                    "We review your goals and technical scope.",
                    "We align on architecture, milestones, and deliverables.",
                    "You receive a clear timeline and project proposal.",
                  ].map((step) => (
                    <li key={step} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-volt" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="lg:col-span-8">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
